package com.brightforth.messenger.controllers.api;

import com.brightforth.messenger.services.Blocks;
import com.brightforth.messenger.models.Chat;
import com.brightforth.messenger.models.Group;
import com.brightforth.messenger.models.Message;
import com.brightforth.messenger.models.Status;
import com.brightforth.messenger.models.enums.ChatType;
import com.brightforth.messenger.exceptions.HttpStatusException;
import java.security.Principal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Date;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.bson.Document;
import org.bson.types.ObjectId;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.data.mongodb.core.query.Update;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

/** Blocking people, reporting abuse, and the moderators' queue of reports. */
@RestController
@RequestMapping("/api/v1")
public class SafetyController {
    private static final String REPORTS = "hub_reports";

    public record NewReport(String kind, String targetId, String reason) {}
    public record Decision(String action) {}

    private final MongoTemplate mongo;
    private final Blocks blocks;

    public SafetyController(MongoTemplate mongo, Blocks blocks) {
        this.mongo = mongo;
        this.blocks = blocks;
    }

    @GetMapping("/blocks")
    public List<String> list(Principal me) {
        return blocks.of(me.getName());
    }

    @PutMapping("/blocks/{userId}")
    public Map<String, Boolean> block(Principal me, @PathVariable String userId) {
        if (userId.equals(me.getName())) throw HttpStatusException.badRequest("You cannot block yourself");
        blocks.add(me.getName(), userId);
        return Map.of("blocked", true);
    }

    @DeleteMapping("/blocks/{userId}")
    public Map<String, Boolean> unblock(Principal me, @PathVariable String userId) {
        blocks.remove(me.getName(), userId);
        return Map.of("blocked", false);
    }

    /** For the chat screen: who the other person is, and whether I have blocked them. */
    @GetMapping("/blocks/chat/{chatId}")
    public Map<String, Object> inChat(Principal me, @PathVariable String chatId) {
        Chat chat = mongo.findById(chatId, Chat.class);
        if (chat == null || chat.getChatType() != ChatType.PRIVATE || !chat.getParticipantIds().contains(me.getName())) {
            throw HttpStatusException.notFound("CHAT_NOT_FOUND", "Chat not found");
        }
        String other = chat.getParticipantIds().stream().filter(id -> !id.equals(me.getName())).findFirst().orElse("");
        return Map.of("otherUserId", other, "blocked", blocks.of(me.getName()).contains(other));
    }

    @PostMapping("/reports")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, String> report(Principal me, @RequestBody NewReport req) {
        String reason = req.reason() == null ? "" : req.reason().trim();
        if (reason.isEmpty() || reason.length() > 1000) throw HttpStatusException.badRequest("Say what is wrong, in up to 1000 characters");
        if (req.kind() == null || req.targetId() == null) throw HttpStatusException.badRequest("kind and targetId are required");
        String about;
        String snapshot = null;
        switch (req.kind()) {
            case "MESSAGE" -> {
                Message m = mongo.findById(req.targetId(), Message.class);
                Chat chat = m == null ? null : mongo.findById(m.getChatId(), Chat.class);
                if (chat == null || !chat.getParticipantIds().contains(me.getName())) throw HttpStatusException.notFound("NOT_FOUND", "Message not found");
                about = m.getSenderId();
                snapshot = m.getContent() != null ? m.getContent() : m.getFileName();
            }
            case "STATUS" -> {
                Status s = mongo.findById(req.targetId(), Status.class);
                if (s == null) throw HttpStatusException.notFound("NOT_FOUND", "Status not found");
                about = s.getOwnerId();
                snapshot = s.getText() != null ? s.getText() : s.getCaption();
            }
            case "GROUP" -> {
                Group g = mongo.findById(req.targetId(), Group.class);
                if (g == null || !g.getMemberIds().contains(me.getName())) throw HttpStatusException.notFound("NOT_FOUND", "Group not found");
                about = g.getAdminId();
                snapshot = g.getName();
            }
            case "USER" -> about = req.targetId();
            default -> throw HttpStatusException.badRequest("kind must be MESSAGE, STATUS, GROUP or USER");
        }
        if (me.getName().equals(about) && !"GROUP".equals(req.kind())) throw HttpStatusException.badRequest("You cannot report yourself");
        Document d = new Document("kind", req.kind()).append("targetId", req.targetId()).append("reporterId", me.getName())
                .append("reportedUserId", about).append("reason", reason).append("snapshot", snapshot)
                .append("status", "OPEN").append("createdAt", new Date());
        mongo.insert(d, REPORTS);
        return Map.of("message", "Thank you. A moderator will look at it.");
    }

    @GetMapping("/moderation/reports")
    public List<Map<String, Object>> queue(@RequestParam(defaultValue = "OPEN") String status) {
        List<Map<String, Object>> out = new ArrayList<>();
        Query q = Query.query(Criteria.where("status").is(status)).with(Sort.by(Sort.Direction.DESC, "createdAt")).limit(200);
        for (Document d : mongo.find(q, Document.class, REPORTS)) {
            Map<String, Object> row = new LinkedHashMap<>(d);
            row.remove("_id");
            row.remove("_class");
            row.put("id", String.valueOf(d.get("_id")));
            out.add(row);
        }
        return out;
    }

    @PostMapping("/moderation/reports/{id}")
    public Map<String, String> decide(Principal me, @PathVariable String id, @RequestBody Decision req) {
        if (!ObjectId.isValid(id)) throw HttpStatusException.notFound("NOT_FOUND", "Report not found");
        Query one = Query.query(Criteria.where("_id").is(new ObjectId(id)));
        Document d = mongo.findOne(one, Document.class, REPORTS);
        if (d == null) throw HttpStatusException.notFound("NOT_FOUND", "Report not found");
        String result;
        if ("DISMISS".equals(req.action())) {
            result = "DISMISSED";
        } else if ("REMOVE".equals(req.action())) {
            Query target = Query.query(Criteria.where("_id").is(d.getString("targetId")));
            switch (d.getString("kind")) {
                case "MESSAGE" -> mongo.updateFirst(target, new Update().set("isDeleted", true).set("isDeletedForEveryone", true)
                        .unset("content").unset("mediaUrl").unset("attachmentId").unset("fileName").unset("location"), Message.class);
                case "STATUS" -> mongo.updateFirst(target, new Update().set("expiresAt", LocalDateTime.now())
                        .unset("text").unset("caption").unset("attachmentId"), Status.class);
                case "GROUP" -> {
                    mongo.updateFirst(target, new Update().set("isActive", false), Group.class);
                    mongo.updateMulti(Query.query(Criteria.where("groupId").is(d.getString("targetId"))), new Update().set("isActive", false), Chat.class);
                }
                default -> throw HttpStatusException.badRequest("Accounts are suspended or banned from the admin screen. Dismiss this report once that is done");
            }
            result = "REMOVED";
        } else {
            throw HttpStatusException.badRequest("action must be DISMISS or REMOVE");
        }
        mongo.updateFirst(one, new Update().set("status", result).set("handledBy", me.getName()).set("handledAt", new Date()), REPORTS);
        return Map.of("status", result);
    }
}
