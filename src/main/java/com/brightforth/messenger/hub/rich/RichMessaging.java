package com.brightforth.messenger.hub.rich;

import com.brightforth.messenger.hub.entity.Chat;
import com.brightforth.messenger.hub.entity.Group;
import com.brightforth.messenger.hub.entity.Message;
import com.brightforth.messenger.hub.enums.ChatType;
import com.brightforth.messenger.hub.exception.HttpStatusException;
import com.brightforth.messenger.hub.storage.FileStorage;
import java.security.Principal;
import java.time.LocalDateTime;
import java.util.Collection;
import java.util.Date;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.regex.Pattern;
import org.bson.Document;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.data.mongodb.core.query.Update;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.web.bind.annotation.*;

/** Search, pinned messages, starred messages, per-chat mute and disappearing messages. */
@RestController
public class RichMessaging {
    private static final String PINS = "hub_pins", STARS = "hub_stars", MUTES = "hub_chat_mutes", TIMERS = "hub_chat_timers";
    private static final Set<Integer> TIMES = Set.of(0, 3600, 86400, 604800);

    public record Muted(boolean muted) {}
    public record Disappearing(int seconds) {}

    private final MongoTemplate mongo;
    private final FileStorage files;

    public RichMessaging(MongoTemplate mongo, FileStorage files) {
        this.mongo = mongo;
        this.files = files;
    }

    /** True if this person has silenced this chat. Used when deciding whether to notify them. */
    public static boolean isMuted(MongoTemplate mongo, String chatId, String userId) {
        return mongo.exists(Query.query(Criteria.where("chatId").is(chatId).and("userId").is(userId)), MUTES);
    }

    @GetMapping("/api/v1/chats/{chatId}/search")
    public List<Map<String, Object>> search(Principal me, @PathVariable String chatId, @RequestParam String q) {
        chat(me, chatId);
        String text = q.trim();
        if (text.length() < 2 || text.length() > 100) throw HttpStatusException.badRequest("Search for 2 to 100 characters");
        Query query = Query.query(visible(me).and("chatId").is(chatId)
                .and("content").regex(Pattern.compile(Pattern.quote(text), Pattern.CASE_INSENSITIVE | Pattern.UNICODE_CASE)))
                .with(Sort.by(Sort.Direction.DESC, "createdAt")).limit(50);
        return views(mongo.find(query, Message.class));
    }

    @GetMapping("/api/v1/chats/{chatId}/pins")
    public List<Map<String, Object>> pins(Principal me, @PathVariable String chatId) {
        chat(me, chatId);
        List<String> ids = mongo.find(by("chatId", chatId), Document.class, PINS).stream().map(d -> d.getString("messageId")).toList();
        return views(mongo.find(Query.query(visible(me).and("_id").in(ids)), Message.class));
    }

    @PutMapping("/api/v1/chats/{chatId}/pins/{messageId}")
    public Map<String, Boolean> pin(Principal me, @PathVariable String chatId, @PathVariable String messageId) {
        chat(me, chatId);
        if (!mongo.exists(Query.query(visible(me).and("_id").is(messageId).and("chatId").is(chatId)), Message.class)) {
            throw HttpStatusException.notFound("NOT_FOUND", "Message not found");
        }
        if (mongo.count(by("chatId", chatId), PINS) >= 20) throw HttpStatusException.badRequest("A chat can have up to 20 pinned messages. Unpin one first");
        mongo.upsert(Query.query(Criteria.where("chatId").is(chatId).and("messageId").is(messageId)),
                new Update().setOnInsert("by", me.getName()), PINS);
        return Map.of("pinned", true);
    }

    @DeleteMapping("/api/v1/chats/{chatId}/pins/{messageId}")
    public Map<String, Boolean> unpin(Principal me, @PathVariable String chatId, @PathVariable String messageId) {
        chat(me, chatId);
        mongo.remove(Query.query(Criteria.where("chatId").is(chatId).and("messageId").is(messageId)), PINS);
        return Map.of("pinned", false);
    }

    @GetMapping("/api/v1/starred")
    public List<Map<String, Object>> starred(Principal me) {
        List<String> ids = mongo.find(by("userId", me.getName()), Document.class, STARS).stream().map(d -> d.getString("messageId")).toList();
        List<Message> found = mongo.find(Query.query(visible(me).and("_id").in(ids)), Message.class);
        // Someone who has left a group keeps their star, but no longer gets to read the message.
        return views(found.stream().filter(m -> member(me, m.getChatId())).toList());
    }

    @PutMapping("/api/v1/starred/{messageId}")
    public Map<String, Boolean> star(Principal me, @PathVariable String messageId) {
        Message m = mongo.findById(messageId, Message.class);
        if (m == null || !member(me, m.getChatId())) throw HttpStatusException.notFound("NOT_FOUND", "Message not found");
        mongo.upsert(Query.query(Criteria.where("userId").is(me.getName()).and("messageId").is(messageId)),
                new Update().setOnInsert("at", new Date()), STARS);
        return Map.of("starred", true);
    }

    @DeleteMapping("/api/v1/starred/{messageId}")
    public Map<String, Boolean> unstar(Principal me, @PathVariable String messageId) {
        mongo.remove(Query.query(Criteria.where("userId").is(me.getName()).and("messageId").is(messageId)), STARS);
        return Map.of("starred", false);
    }

    @GetMapping("/api/v1/chats/{chatId}/preferences")
    public Map<String, Object> preferences(Principal me, @PathVariable String chatId) {
        chat(me, chatId);
        Document t = mongo.findById(chatId, Document.class, TIMERS);
        return Map.of("muted", isMuted(mongo, chatId, me.getName()), "disappearingSeconds", t == null ? 0 : t.getInteger("seconds", 0));
    }

    @PutMapping("/api/v1/chats/{chatId}/mute")
    public Map<String, Boolean> mute(Principal me, @PathVariable String chatId, @RequestBody Muted req) {
        chat(me, chatId);
        Query q = Query.query(Criteria.where("chatId").is(chatId).and("userId").is(me.getName()));
        if (req.muted()) mongo.upsert(q, new Update().setOnInsert("at", new Date()), MUTES);
        else mongo.remove(q, MUTES);
        return Map.of("muted", req.muted());
    }

    @PutMapping("/api/v1/chats/{chatId}/disappearing")
    public Map<String, Integer> disappearing(Principal me, @PathVariable String chatId, @RequestBody Disappearing req) {
        Chat chat = chat(me, chatId);
        if (!TIMES.contains(req.seconds())) throw HttpStatusException.badRequest("Choose off, 1 hour, 1 day or 1 week");
        if (chat.getChatType() == ChatType.GROUP) {
            Group g = chat.getGroupId() == null ? null : mongo.findById(chat.getGroupId(), Group.class);
            if (g == null || !me.getName().equals(g.getAdminId())) throw HttpStatusException.forbidden("Only the group owner can change this");
        }
        if (req.seconds() == 0) mongo.remove(by("_id", chatId), TIMERS);
        // Only messages sent from now on disappear. Turning the timer on never wipes history.
        else mongo.upsert(by("_id", chatId), new Update().set("seconds", req.seconds()).set("since", new Date()), TIMERS);
        return Map.of("seconds", req.seconds());
    }

    @Scheduled(fixedDelay = 60000, initialDelay = 45000)
    public void expire() {
        sweep(0);
    }

    @PostMapping("/internal/disappearing/sweep")
    public Map<String, Long> sweepNow(@RequestParam(defaultValue = "0") long aheadSeconds) {
        return Map.of("removed", sweep(aheadSeconds));
    }

    private long sweep(long aheadSeconds) {
        long removed = 0;
        for (Document t : mongo.findAll(Document.class, TIMERS)) {
            String chatId = String.valueOf(t.get("_id"));
            LocalDateTime since = LocalDateTime.ofInstant(t.getDate("since").toInstant(), java.time.ZoneId.systemDefault());
            LocalDateTime before = LocalDateTime.now().plusSeconds(aheadSeconds).minusSeconds(t.getInteger("seconds", 0));
            if (!before.isAfter(since)) continue;
            Criteria due = Criteria.where("chatId").is(chatId).and("isDeletedForEveryone").ne(true).and("createdAt").gte(since).lte(before);
            List<Message> old = mongo.find(Query.query(due).limit(1000), Message.class);
            if (old.isEmpty()) continue;
            Collection<String> ids = old.stream().map(Message::getId).toList();
            for (Document a : mongo.find(Query.query(Criteria.where("messageId").in(ids)), Document.class, "hub_attachments")) {
                String path = a.getString("storagePath");
                if (path != null) files.deleteQuietly(path);
            }
            mongo.remove(Query.query(Criteria.where("messageId").in(ids)), "hub_attachments");
            Update gone = new Update().set("isDeleted", true).set("isDeletedForEveryone", true);
            for (String f : new String[] {"content", "mediaUrl", "attachmentId", "fileName", "fileSize", "mimeType", "location"}) gone.unset(f);
            removed += mongo.updateMulti(Query.query(Criteria.where("_id").in(ids)), gone, Message.class).getModifiedCount();
        }
        return removed;
    }

    private Chat chat(Principal me, String chatId) {
        Chat c = mongo.findById(chatId, Chat.class);
        if (c == null || !c.getParticipantIds().contains(me.getName())) throw HttpStatusException.notFound("CHAT_NOT_FOUND", "Chat not found");
        return c;
    }

    private boolean member(Principal me, String chatId) {
        Chat c = chatId == null ? null : mongo.findById(chatId, Chat.class);
        return c != null && c.getParticipantIds().contains(me.getName());
    }

    private static Criteria visible(Principal me) {
        return Criteria.where("isDeletedForEveryone").ne(true).and("deletedForUsers").ne(me.getName());
    }

    private static Query by(String field, Object value) {
        return Query.query(Criteria.where(field).is(value));
    }

    private static List<Map<String, Object>> views(List<Message> messages) {
        return messages.stream().map(m -> {
            Map<String, Object> v = new LinkedHashMap<>();
            v.put("id", m.getId());
            v.put("chatId", m.getChatId());
            v.put("senderId", m.getSenderId());
            v.put("content", m.getContent());
            v.put("fileName", m.getFileName());
            v.put("messageType", String.valueOf(m.getMessageType()));
            v.put("createdAt", String.valueOf(m.getCreatedAt()));
            return v;
        }).toList();
    }
}
