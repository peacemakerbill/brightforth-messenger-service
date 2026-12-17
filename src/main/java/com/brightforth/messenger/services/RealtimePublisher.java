package com.brightforth.messenger.services;

import io.lettuce.core.RedisClient;
import io.lettuce.core.api.StatefulRedisConnection;
import io.lettuce.core.pubsub.RedisPubSubAdapter;
import io.lettuce.core.pubsub.StatefulRedisPubSubConnection;
import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import java.util.HashMap;
import java.util.Map;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Component;
import tools.jackson.databind.json.JsonMapper;

/**
 * Delivers live events to connected sockets. With no REDIS_URL, events go to the sockets on this instance, which is
 * all one instance needs. With REDIS_URL set, events go through Redis so every instance delivers to its own sockets,
 * and the count of each person's open sockets is shared.
 */
@Slf4j
@Component
public class RealtimePublisher {

    private static final String CHANNEL = "brightforth:messenger:events";
    private static final String ONLINE = "brightforth:messenger:online:";

    private final ObjectProvider<SimpMessagingTemplate> template;
    private final JsonMapper json;
    private final String redisUrl;
    private RedisClient client;
    private StatefulRedisConnection<String, String> commands;
    private StatefulRedisPubSubConnection<String, String> events;

    public RealtimePublisher(ObjectProvider<SimpMessagingTemplate> template, JsonMapper json,
                             @Value("${REDIS_URL:}") String redisUrl) {
        this.template = template;
        this.json = json;
        this.redisUrl = redisUrl.trim();
    }

    @PostConstruct
    public void connect() {
        if (redisUrl.isEmpty()) return;
        client = RedisClient.create(redisUrl);
        commands = client.connect();
        events = client.connectPubSub();
        events.addListener(new RedisPubSubAdapter<String, String>() {
            @Override
            public void message(String channel, String text) {
                try {
                    Map<?, ?> e = json.readValue(text, Map.class);
                    deliver((String) e.get("user"), (String) e.get("to"), e.get("payload"));
                } catch (RuntimeException ex) {
                    log.warn("Ignoring a live event that could not be read: {}", ex.toString());
                }
            }
        });
        events.sync().subscribe(CHANNEL);
        log.info("Live events are shared through Redis");
    }

    @PreDestroy
    public void close() {
        if (client != null) client.shutdown();
    }

    public void convertAndSendToUser(String userId, String destination, Object payload) {
        publish(userId, destination, payload);
    }

    public void convertAndSend(String destination, Object payload) {
        publish(null, destination, payload);
    }

    /** Records a socket opening (+1) or closing (-1) and returns how many this person has across all instances. */
    public long sockets(String userId, int change, long local) {
        if (commands == null) return local;
        try {
            String key = ONLINE + userId;
            long n = change > 0 ? commands.sync().incr(key) : commands.sync().decr(key);
            if (n <= 0) commands.sync().del(key);
            else commands.sync().expire(key, 86400);
            return Math.max(0, n);
        } catch (RuntimeException e) {
            log.warn("Could not update shared presence: {}", e.toString());
            return local;
        }
    }

    private void publish(String userId, String destination, Object payload) {
        if (commands != null) {
            try {
                Map<String, Object> e = new HashMap<>();
                e.put("user", userId);
                e.put("to", destination);
                e.put("payload", payload);
                commands.sync().publish(CHANNEL, json.writeValueAsString(e));
                return;
            } catch (RuntimeException ex) {
                log.warn("Redis did not take a live event, delivering on this instance only: {}", ex.toString());
            }
        }
        deliver(userId, destination, payload);
    }

    private void deliver(String userId, String destination, Object payload) {
        try {
            if (userId == null) template.getObject().convertAndSend(destination, payload);
            else template.getObject().convertAndSendToUser(userId, destination, payload);
        } catch (RuntimeException e) {
            log.warn("Could not deliver {}: {}", destination, e.toString());
        }
    }
}
