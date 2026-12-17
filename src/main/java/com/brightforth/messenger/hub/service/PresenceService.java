package com.brightforth.messenger.hub.service;

import com.brightforth.messenger.hub.entity.UserPresence;
import com.brightforth.messenger.hub.realtime.RealtimePublisher;
import com.brightforth.messenger.hub.repository.UserPresenceRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Slf4j
@Service
@RequiredArgsConstructor
public class PresenceService {

    private final java.util.concurrent.ConcurrentHashMap<String, Integer> sessions = new java.util.concurrent.ConcurrentHashMap<>();

    private final UserPresenceRepository presenceRepository;
    private final RealtimePublisher realtimePublisher;

    /**
     * Call when a WebSocket session connects. Tracks an active-session
     * count per user in memory (one instance, so this is
     * correct even if a user's two tabs land on different instances
     * on this server). Only the FIRST concurrent session
     * actually marks the user online and broadcasts it - a second tab
     * connecting doesn't re-broadcast, since they're already online.
     */
    public void registerConnect(String userId) {
        int local = sessions.merge(userId, 1, Integer::sum);
        long count = realtimePublisher.sockets(userId, 1, local);
        if (count == 1) {
            userOnline(userId);
        } else {
            log.debug("User {} has {} concurrent sessions - already online, no broadcast", userId, count);
        }
    }

    /**
     * Call when a WebSocket session disconnects. Only marks the user
     * offline and broadcasts it once the LAST concurrent session closes
     * (count reaches zero) - closing one of several open tabs no longer
     * incorrectly marks the user offline while they're still connected
     * elsewhere.
     */
    public void registerDisconnect(String userId) {
        Integer count = sessions.computeIfPresent(userId, (k, n) -> n <= 1 ? null : n - 1);
        long everywhere = realtimePublisher.sockets(userId, -1, count == null ? 0 : count);
        if (everywhere == 0) {
            userOffline(userId);
        } else {
            log.debug("User {} still has {} concurrent session(s) - staying online", userId, count);
        }
    }

    private void userOnline(String userId) {
        UserPresence presence = presenceRepository.findById(userId)
                .orElse(new UserPresence());

        presence.setUserId(userId);
        presence.setOnline(true);
        presence.setLastSeen(LocalDateTime.now());
        presenceRepository.save(presence);

        Map<String, Object> payload = new HashMap<>();
        payload.put("userId", userId);
        payload.put("status", "ONLINE");

        realtimePublisher.convertAndSend("/topic/presence", payload);
    }

    private void userOffline(String userId) {
        UserPresence presence = presenceRepository.findById(userId).orElse(null);
        if (presence != null) {
            presence.setOnline(false);
            presence.setLastSeen(LocalDateTime.now());
            presenceRepository.save(presence);

            Map<String, Object> payload = new HashMap<>();
            payload.put("userId", userId);
            payload.put("status", "OFFLINE");

            realtimePublisher.convertAndSend("/topic/presence", payload);
        }
    }

    public UserPresence getPresence(String userId) {
        return presenceRepository.findById(userId)
                .orElseGet(() -> {
                    UserPresence p = new UserPresence();
                    p.setUserId(userId);
                    p.setOnline(false);
                    p.setLastSeen(LocalDateTime.now().minusDays(1));
                    return p;
                });
    }
}