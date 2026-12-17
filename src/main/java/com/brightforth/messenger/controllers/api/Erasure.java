package com.brightforth.messenger.controllers.api;

import com.brightforth.messenger.clients.AuthInternalClient;
import com.brightforth.messenger.services.Blocks;
import com.brightforth.messenger.services.storage.FileStorage;
import java.util.Date;
import java.util.Map;
import org.bson.Document;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.data.mongodb.core.query.Update;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Removes a person's messenger data once the auth service has erased their account. Asks auth for erased accounts
 * every ten minutes and works through the ones not handled yet, so a service that was down catches up.
 */
@RestController
public class Erasure {
    private static final Logger log = LoggerFactory.getLogger(Erasure.class);
    private static final String DONE = "hub_erased";

    private final MongoTemplate mongo;
    private final FileStorage files;
    private final AuthInternalClient auth;

    public Erasure(MongoTemplate mongo, FileStorage files, AuthInternalClient auth) {
        this.mongo = mongo;
        this.files = files;
        this.auth = auth;
    }

    @Scheduled(fixedDelay = 600000, initialDelay = 60000)
    public void scheduled() {
        try {
            sweep();
        } catch (Exception e) {
            log.warn("Could not check for erased accounts, will try again: {}", e.toString());
        }
    }

    @PostMapping("/internal/privacy/sweep")
    public Map<String, Integer> now() throws Exception {
        return Map.of("erased", sweep());
    }

    public synchronized int sweep() throws Exception {
        String body = auth.erasures();
        if (body == null) return 0;
        int n = 0;
        for (String id : body.lines().filter(l -> !l.isBlank()).toList()) {
            if (mongo.exists(by("userId", id), DONE)) continue;
            erase(id);
            mongo.insert(new Document("userId", id).append("at", new Date()), DONE);
            n++;
        }
        return n;
    }

    private void erase(String id) {
        for (Document a : mongo.find(by("uploaderId", id), Document.class, "hub_attachments")) {
            String path = a.getString("storagePath");
            if (path != null) files.deleteQuietly(path);
        }
        mongo.remove(by("uploaderId", id), "hub_attachments");
        Update gone = new Update().set("isDeleted", true).set("isDeletedForEveryone", true);
        for (String f : new String[] {"content", "mediaUrl", "attachmentId", "fileName", "fileSize", "mimeType", "location"}) gone.unset(f);
        mongo.updateMulti(by("senderId", id), gone, "hub_messages");
        for (Document s : mongo.find(by("ownerId", id), Document.class, "hub_statuses")) {
            String sid = String.valueOf(s.get("_id"));
            mongo.remove(by("statusId", sid), "hub_status_activity");
            mongo.remove(by("statusId", sid), "hub_status_comments");
        }
        mongo.remove(by("ownerId", id), "hub_statuses");
        mongo.remove(by("authorId", id), "hub_status_comments");
        for (String c : new String[] {"hub_status_activity", "hub_message_reactions", "hub_notifications", "hub_group_members", "hub_user_presence"}) {
            mongo.remove(by("userId", id), c);
        }
        mongo.updateMulti(by("memberIds", id), new Update().pull("memberIds", id), "hub_groups");
        mongo.updateMulti(by("senderId", id), new Update().set("senderName", "Deleted user").set("text", ""), "hub_call_messages");
        mongo.updateMulti(by("participants.userId", id), new Update()
                .set("participants.$.displayName", "Deleted user").unset("participants.$.profilePictureUrl"), "hub_calls");
        mongo.updateMulti(by("participantIds", id), new Update().unset("participantEmails." + id), "hub_chats");
        mongo.updateMulti(by("senderId", id), new Update().set("text", ""), "messages");
        mongo.remove(by("hostId", id), "meetings");
        mongo.remove(by("blockerId", id), Blocks.COLLECTION);
        mongo.remove(by("blockedId", id), Blocks.COLLECTION);
        mongo.updateMulti(by("reporterId", id), new Update().unset("reporterId"), "hub_reports");
        log.info("Removed the messenger data of an erased account");
    }

    private static Query by(String field, Object value) {
        return Query.query(Criteria.where(field).is(value));
    }
}
