package com.brightforth.messenger.hub.migrate;

import com.brightforth.messenger.hub.entity.Chat;
import com.brightforth.messenger.hub.entity.Group;
import com.brightforth.messenger.hub.entity.GroupMember;
import com.brightforth.messenger.hub.entity.Message;
import com.brightforth.messenger.hub.enums.ChatType;
import com.brightforth.messenger.hub.service.ChatService;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.bson.Document;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.data.mongodb.core.query.Update;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Copies conversations from the first version of the messenger into the new chats. Safe to run any number of times:
 * each message is copied once, and the original collections are never changed apart from noting where they went.
 */
@RestController
public class OldChatsMigration {
    private static final Logger log = LoggerFactory.getLogger(OldChatsMigration.class);

    private final MongoTemplate mongo;
    private final ChatService chats;

    public OldChatsMigration(MongoTemplate mongo, ChatService chats) {
        this.mongo = mongo;
        this.chats = chats;
    }

    @EventListener(ApplicationReadyEvent.class)
    public void onStart() {
        try {
            run();
        } catch (RuntimeException e) {
            log.warn("Could not move the older conversations over, will try again at the next start: {}", e.toString());
        }
    }

    @PostMapping("/internal/migrate/conversations")
    public Map<String, Integer> now() {
        return Map.of("messages", run());
    }

    synchronized int run() {
        int copied = 0;
        for (Document c : mongo.findAll(Document.class, "conversations")) {
            List<String> members = c.getList("members", String.class);
            if (members == null || members.size() < 2) continue;
            String chatId = c.getString("migratedTo");
            if (chatId == null) {
                chatId = "PRIVATE".equals(c.getString("type")) && members.size() == 2
                        ? chats.getOrCreatePrivateChat(members.get(0), null, members.get(1), null).chatId()
                        : group(c, members);
                mongo.updateFirst(Query.query(Criteria.where("_id").is(c.get("_id"))), Update.update("migratedTo", chatId), "conversations");
            }
            Message last = null;
            Query q = Query.query(Criteria.where("conversationId").is(String.valueOf(c.get("_id"))))
                    .with(Sort.by(Sort.Direction.ASC, "createdAt"));
            for (Document old : mongo.find(q, Document.class, "messages")) {
                String key = "migrated:" + old.get("_id");
                String text = old.getString("text");
                if (text == null || text.isBlank()) continue;
                if (mongo.exists(Query.query(Criteria.where("idempotencyKey").is(key)), Message.class)) continue;
                Message m = new Message();
                m.setIdempotencyKey(key);
                m.setChatId(chatId);
                m.setSenderId(old.getString("senderId"));
                m.setContent(text);
                m.setReadBy(new ArrayList<>(members));
                Date at = old.getDate("createdAt");
                m.setCreatedAt(at == null ? LocalDateTime.now() : LocalDateTime.ofInstant(at.toInstant(), ZoneId.systemDefault()));
                Message saved = mongo.insert(m);
                // Auditing stamps new documents with the current time, so put the original time back.
                mongo.updateFirst(Query.query(Criteria.where("_id").is(saved.getId())),
                        Update.update("createdAt", at == null ? new Date() : at), Message.class);
                last = saved;
                copied++;
            }
            if (last != null) {
                mongo.updateFirst(Query.query(Criteria.where("_id").is(chatId)
                                .and("lastMessageAt").is(null)),
                        new Update().set("lastMessageId", last.getId()).set("lastMessageAt", last.getCreatedAt()), Chat.class);
            }
        }
        if (copied > 0) log.info("Moved {} messages from the older conversations into the new chats", copied);
        return copied;
    }

    private String group(Document c, List<String> members) {
        Group g = new Group();
        String name = c.getString("name");
        g.setName(name == null || name.isBlank() ? "Group" : name);
        g.setAdminId(members.get(0));
        g.setCreatedAt(LocalDateTime.now());
        g.getMemberIds().addAll(members);
        Group saved = mongo.insert(g);
        for (String id : members) {
            GroupMember gm = new GroupMember();
            gm.setGroupId(saved.getId());
            gm.setUserId(id);
            gm.setRole(id.equals(members.get(0)) ? "ADMIN" : "MEMBER");
            gm.setJoinedAt(LocalDateTime.now());
            mongo.insert(gm);
        }
        Chat chat = new Chat();
        chat.setChatType(ChatType.GROUP);
        chat.setGroupId(saved.getId());
        chat.getParticipantIds().addAll(members);
        chat.setCreatedAt(LocalDateTime.now());
        chat.setActive(true);
        return mongo.insert(chat).getId();
    }
}
