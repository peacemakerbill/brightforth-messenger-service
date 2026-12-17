package com.brightforth.messenger.security;

import com.brightforth.messenger.config.JwtKeys;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import java.security.PublicKey;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

/** Verifies an access token outside the HTTP filter chain, for the live socket. */
@Component
public class TokenCheck {
    private final PublicKey key;

    public TokenCheck(@Value("${jwt.public-key}") String publicKey) {
        this.key = JwtKeys.publicKey(publicKey);
    }

    /** The token's claims, or null if it is invalid, expired or its session has been ended. */
    public Claims claims(String token) {
        try {
            Claims c = Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload();
            String role = c.get("role", String.class);
            if (c.getSubject() == null || role == null
                    || !List.of("USER", "SPONSOR", "MODERATOR", "COMPLIANCE", "FINANCE", "ADMIN").contains(role)
                    || Revoked.is(c.get("sid", String.class))) return null;
            return c;
        } catch (RuntimeException e) {
            return null;
        }
    }
}
