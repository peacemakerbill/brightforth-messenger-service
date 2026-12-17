package com.brightforth.messenger.controllers.legacy;

import com.brightforth.messenger.services.legacy.ChatSocket;
import com.brightforth.messenger.models.legacy.Conversation;
import com.brightforth.messenger.models.legacy.Message;
import com.brightforth.messenger.models.legacy.Meeting;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.nio.charset.StandardCharsets;
import java.security.Principal;
import java.time.Duration;
import java.time.Instant;
import java.util.Date;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/v1")
public class MessengerController {
    public record NewConversation(@NotEmpty List<String> members, String name) {}
    public record NewMessage(@NotBlank String clientId, @NotBlank @Size(max = 10000) String text) {}
    public record NewMeeting(@NotBlank String title, @NotNull Instant startsAt, List<String> invitees) {}

    private final MongoTemplate mongo;
    private final ChatSocket socket;
    private final String url, apiKey, apiSecret;

    public MessengerController(MongoTemplate mongo, ChatSocket socket, @Value("${livekit.url}") String url,
                               @Value("${livekit.api-key}") String apiKey, @Value("${livekit.api-secret}") String apiSecret) {
        this.mongo = mongo; this.socket = socket; this.url = url; this.apiKey = apiKey; this.apiSecret = apiSecret;
    }

    @PostMapping("/conversations")
    public Conversation create(Principal me, @Valid @RequestBody NewConversation req) {
        Set<String> members = new LinkedHashSet<>(req.members());
        members.add(me.getName());
        if (members.size() < 2) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Add at least one other person");
        Conversation c = new Conversation();
        c.members = List.copyOf(members);
        boolean group = members.size() > 2 || (req.name() != null && !req.name().isBlank());
        c.type = group ? "GROUP" : "PRIVATE";
        c.name = req.name();
        if (!group) {
            c.pairKey = String.join(":", members.stream().sorted().toList());
            Conversation existing = mongo.findOne(Query.query(Criteria.where("pairKey").is(c.pairKey)), Conversation.class);
            if (existing != null) return existing;
        }
        return mongo.insert(c);
    }

    @GetMapping("/conversations")
    public List<Conversation> mine(Principal me) {
        return mongo.find(Query.query(Criteria.where("members").is(me.getName())).limit(200), Conversation.class);
    }

    @GetMapping("/conversations/{id}/messages")
    public List<Message> messages(Principal me, @PathVariable String id) {
        conversation(me, id);
        return mongo.find(Query.query(Criteria.where("conversationId").is(id))
                .with(Sort.by(Sort.Direction.DESC, "createdAt")).limit(100), Message.class);
    }

    @PostMapping("/conversations/{id}/messages")
    public Message send(Principal me, @PathVariable String id, @Valid @RequestBody NewMessage req) {
        Conversation c = conversation(me, id);
        unblocked(me, c);
        Message m = new Message();
        m.conversationId = id; m.senderId = me.getName(); m.clientId = req.clientId(); m.text = req.text();
        try {
            m = mongo.insert(m);
        } catch (DuplicateKeyException e) {
            return mongo.findOne(Query.query(Criteria.where("conversationId").is(id)
                    .and("senderId").is(me.getName()).and("clientId").is(req.clientId())), Message.class);
        }
        socket.push(c.members, m);
        return m;
    }

    @PostMapping("/conversations/{id}/call")
    public Map<String, String> call(Principal me, @PathVariable String id) {
        unblocked(me, conversation(me, id));
        return join(me.getName(), "conversation-" + id);
    }

    @PostMapping("/meetings")
    public Meeting schedule(Principal me, @Valid @RequestBody NewMeeting req) {
        Meeting m = new Meeting();
        m.hostId = me.getName(); m.title = req.title(); m.startsAt = req.startsAt();
        m.invitees = req.invitees() == null ? List.of() : req.invitees();
        return mongo.insert(m);
    }

    @GetMapping("/meetings")
    public List<Meeting> meetings(Principal me) {
        return mongo.find(Query.query(new Criteria().orOperator(Criteria.where("hostId").is(me.getName()),
                Criteria.where("invitees").is(me.getName()))).limit(200), Meeting.class);
    }

    @PostMapping("/meetings/{id}/token")
    public Map<String, String> meetingToken(Principal me, @PathVariable String id) {
        Meeting m = mongo.findById(id, Meeting.class);
        if (m == null || !(m.hostId.equals(me.getName()) || m.invitees.contains(me.getName()))) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Meeting not found");
        }
        return join(me.getName(), "meeting-" + id);
    }

    private void unblocked(Principal me, Conversation c) {
        if (!"PRIVATE".equals(c.type)) return;
        for (String other : c.members) {
            if (new com.brightforth.messenger.services.Blocks(mongo).between(me.getName(), other)) {
                throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You cannot contact this person");
            }
        }
    }

    private Conversation conversation(Principal me, String id) {
        Conversation c = mongo.findById(id, Conversation.class);
        if (c == null || !c.members.contains(me.getName())) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Conversation not found");
        return c;
    }

    private Map<String, String> join(String userId, String room) {
        if (apiKey.isBlank() || apiSecret.length() < 32) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "Calls are not configured. Set the LIVEKIT values in .env");
        }
        String token = Jwts.builder().issuer(apiKey).subject(userId)
                .notBefore(new Date()).expiration(Date.from(Instant.now().plus(Duration.ofHours(2))))
                .claim("video", Map.of("roomJoin", true, "room", room, "canPublish", true, "canSubscribe", true))
                .signWith(Keys.hmacShaKeyFor(apiSecret.getBytes(StandardCharsets.UTF_8)), Jwts.SIG.HS256).compact();
        return Map.of("url", url, "room", room, "token", token);
    }
}
