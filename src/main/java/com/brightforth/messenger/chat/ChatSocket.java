package com.brightforth.messenger.chat;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import java.io.IOException;
import java.util.Collection;
import java.util.Date;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import javax.crypto.SecretKey;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.ConcurrentWebSocketSessionDecorator;
import org.springframework.web.socket.handler.TextWebSocketHandler;
import tools.jackson.databind.json.JsonMapper;

/**
 * Pushes new messages to connected members. The client sends its JWT as the first frame, so the token never
 * appears in a URL. Connections are held in memory: moving to several instances needs Redis pub/sub.
 */
@Component
public class ChatSocket extends TextWebSocketHandler {
    private record Client(WebSocketSession session, Date expires) {}

    private final SecretKey key;
    private final JsonMapper json = JsonMapper.builder().build();
    private final Map<String, Set<Client>> online = new ConcurrentHashMap<>();

    public ChatSocket(@Value("${jwt.secret}") String secret) {
        this.key = Keys.hmacShaKeyFor(Decoders.BASE64.decode(secret.trim()));
    }

    @Override
    protected void handleTextMessage(WebSocketSession session, TextMessage message) throws IOException {
        if (session.getAttributes().containsKey("userId")) return;
        try {
            Claims c = Jwts.parser().verifyWith(key).build().parseSignedClaims(message.getPayload()).getPayload();
            session.getAttributes().put("userId", c.getSubject());
            Client client = new Client(new ConcurrentWebSocketSessionDecorator(session, 5000, 256 * 1024), c.getExpiration());
            online.computeIfAbsent(c.getSubject(), k -> ConcurrentHashMap.newKeySet()).add(client);
        } catch (RuntimeException e) {
            session.close(CloseStatus.POLICY_VIOLATION);
        }
    }

    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus status) {
        Object id = session.getAttributes().get("userId");
        Set<Client> set = id == null ? null : online.get(id.toString());
        if (set != null) set.removeIf(c -> c.session().getId().equals(session.getId()));
    }

    public void push(Collection<String> users, Message m) {
        TextMessage out = new TextMessage(json.writeValueAsString(Map.of("id", m.id, "conversationId", m.conversationId,
                "senderId", m.senderId, "text", m.text, "createdAt", m.createdAt.toString())));
        for (String u : users) {
            for (Client c : online.getOrDefault(u, Set.of())) {
                try {
                    if (c.expires() != null && c.expires().before(new Date())) c.session().close(CloseStatus.POLICY_VIOLATION);
                    else c.session().sendMessage(out);
                } catch (IOException | RuntimeException e) {
                    online.getOrDefault(u, Set.of()).remove(c);
                }
            }
        }
    }
}
