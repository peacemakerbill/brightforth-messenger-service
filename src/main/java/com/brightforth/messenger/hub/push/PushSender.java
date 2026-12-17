package com.brightforth.messenger.hub.push;

import com.brightforth.messenger.hub.entity.Call;
import com.brightforth.messenger.hub.entity.Chat;
import com.brightforth.messenger.hub.entity.Message;
import com.brightforth.messenger.hub.enums.MessageType;
import com.brightforth.messenger.hub.rich.RichMessaging;
import com.brightforth.messenger.hub.safety.Blocks;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.Collection;
import java.util.List;
import java.util.concurrent.CompletableFuture;
import org.bson.Document;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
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
    private final String internalKey;
    private final HttpClient http = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(3)).build();

    public PushSender(MongoTemplate mongo, Blocks blocks, @Value("${internal.api-key}") String internalKey) {
        this.mongo = mongo;
        this.blocks = blocks;
        this.internalKey = internalKey;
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
        String base = System.getenv().getOrDefault("AUTH_SERVICE_URL", "http://localhost:9101").replaceAll("/+$", "");
        String json = new Document("userIds", List.copyOf(userIds)).append("title", title).append("body", body).toJson();
        try {
            HttpResponse<Void> r = http.send(HttpRequest.newBuilder(URI.create(base + "/internal/push"))
                    .timeout(Duration.ofSeconds(10)).header("X-Internal-Api-Key", internalKey).header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString(json)).build(), HttpResponse.BodyHandlers.discarding());
            if (r.statusCode() >= 300) log.warn("The auth service answered {} to a push request", r.statusCode());
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        } catch (Exception e) {
            log.warn("Could not ask for a push notification: {}", e.toString());
        }
    }
}
