package com.brightforth.messenger.hub.config;

import com.brightforth.messenger.config.TokenCheck;
import com.brightforth.messenger.hub.client.AuthServiceClient;
import com.brightforth.messenger.hub.dto.response.UserSummaryResponse;
import com.brightforth.messenger.hub.security.WebSocketPrincipal;
import io.jsonwebtoken.Claims;
import java.util.Map;
import java.util.Set;
import org.springframework.messaging.Message;
import org.springframework.messaging.MessageChannel;
import org.springframework.messaging.MessageDeliveryException;
import org.springframework.messaging.simp.stomp.StompCommand;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.messaging.support.ChannelInterceptor;
import org.springframework.messaging.support.MessageHeaderAccessor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Component;

/**
 * The gate on the live socket. A connection needs a valid token, a connected client may subscribe only to the exact
 * destinations below (no wildcards, nobody else's queue), and may send only to the application handlers, never straight
 * to the broker. Anything not explicitly allowed is refused.
 */
@Component
public class WebSocketAuthInterceptor implements ChannelInterceptor {

    static final Set<String> SUBSCRIBABLE = Set.of(
            "/user/queue/messages", "/user/queue/typing", "/user/queue/read-receipts", "/user/queue/delivery-status",
            "/user/queue/reactions", "/user/queue/calls", "/user/queue/groups", "/user/queue/notifications",
            "/user/queue/status", "/user/queue/locations", "/user/queue/errors", "/topic/presence");

    private final TokenCheck tokens;
    private final AuthServiceClient auth;

    public WebSocketAuthInterceptor(TokenCheck tokens, AuthServiceClient auth) {
        this.tokens = tokens;
        this.auth = auth;
    }

    @Override
    public Message<?> preSend(Message<?> message, MessageChannel channel) {
        StompHeaderAccessor accessor = MessageHeaderAccessor.getAccessor(message, StompHeaderAccessor.class);
        if (accessor == null) return message;
        StompCommand command = accessor.getCommand();
        if (command == null || command == StompCommand.DISCONNECT) return message;

        if (command == StompCommand.CONNECT || command == StompCommand.STOMP) {
            String header = accessor.getFirstNativeHeader("Authorization");
            Claims claims = header != null && header.startsWith("Bearer ") ? tokens.claims(header.substring(7)) : null;
            Map<String, Object> session = accessor.getSessionAttributes();
            if (claims == null || session == null) throw new MessageDeliveryException("Sign in to connect");
            UserSummaryResponse me;
            try {
                me = auth.getCurrentUser(header);
            } catch (RuntimeException e) {
                throw new MessageDeliveryException("Sign in to connect");
            }
            if (me == null || !claims.getSubject().equals(me.getId())) throw new MessageDeliveryException("Sign in to connect");
            session.put("bf.token", header.substring(7));
            accessor.setUser(new UsernamePasswordAuthenticationToken(new WebSocketPrincipal(me.getId(), header), null, null));
            return message;
        }

        Map<String, Object> session = accessor.getSessionAttributes();
        Object token = session == null ? null : session.get("bf.token");
        Claims claims = token == null ? null : tokens.claims(token.toString());
        if (claims == null || accessor.getUser() == null) throw new MessageDeliveryException("Your session has ended, connect again");

        String destination = accessor.getDestination();
        if (command == StompCommand.SUBSCRIBE) {
            if (destination == null || !SUBSCRIBABLE.contains(destination)) throw new MessageDeliveryException("You cannot listen to that");
        } else if (command == StompCommand.SEND) {
            if (destination == null || !destination.startsWith("/app/")) throw new MessageDeliveryException("You cannot send to that");
            if (Boolean.TRUE.equals(claims.get("unactivated", Boolean.class))) throw new MessageDeliveryException("Activate your account first");
        }
        return message;
    }
}
