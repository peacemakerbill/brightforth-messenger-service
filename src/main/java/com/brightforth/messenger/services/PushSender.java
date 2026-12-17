package com.brightforth.messenger.services;

import com.brightforth.messenger.models.Call;
import com.brightforth.messenger.models.Chat;
import com.brightforth.messenger.models.Message;
import com.brightforth.messenger.models.enums.MessageType;
import com.brightforth.messenger.controllers.api.RichMessaging;
import com.brightforth.messenger.clients.AuthInternalClient;
import java.util.Collection;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CompletableFuture;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.stereotype.Component;

/**
 * Asks the auth service, which holds people's device tokens, to send a push notification. Message text is never
 * included: a lock screen is not private. A failure here never affects sending a message or starting a call.
 */
@Component
public class PushSender {
    private static final Logger log = LoggerFactory.getLogger(PushSender.class);

    private final MongoTemplate mongo;
    private final Blocks blocks;
    private final AuthInternalClient auth;

    public PushSender(MongoTemplate mongo, Blocks blocks, AuthInternalClient auth) {
        this.mongo = mongo;
        this.blocks = blocks;
        this.auth = auth;
    }

    public void message(Message m) {
        if (m == null || m.getMessageType() == MessageType.CALL) return;
        CompletableFuture.runAsync(() -> {
            try {
                Chat chat = mongo.findById(m.getChatId(), Chat.class);
                if (chat == null) return;
                List<String> to = chat.getParticipantIds().stream()
                        .filter(id -> !id.equals(m.getSenderId()))
                        .filter(id -> !RichMessaging.isMuted(mongo, chat.getId(), id))
                        .filter(id -> !blocks.between(id, m.getSenderId()))
                        .limit(500).toList();
                boolean group = chat.getGroupName() != null && !chat.getGroupName().isBlank();
                send(to, group ? chat.getGroupName() : "Brightforth", group ? "New message in the group" : "You have a new message");
            } catch (RuntimeException e) {
                log.warn("Could not prepare a message push: {}", e.toString());
            }
        });
    }

    public void call(Call call, String userId) {
        CompletableFuture.runAsync(() -> send(List.of(userId), "Incoming call", "Open Brightforth to answer"));
    }

    private void send(Collection<String> userIds, String title, String body) {
        if (userIds.isEmpty()) return;
        try {
            auth.push(Map.of("userIds", List.copyOf(userIds), "title", title, "body", body));
        } catch (RuntimeException e) {
            log.warn("Could not ask for a push notification: {}", e.toString());
        }
    }
}
