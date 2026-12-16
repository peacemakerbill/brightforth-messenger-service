package com.brightforth.messenger.hub.realtime;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Component;

/**
 * Delivers live events to the sockets connected to this instance. One instance needs nothing else. To run several
 * behind a load balancer, this is the one class to swap for a shared relay.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class RealtimePublisher {

    private final ObjectProvider<SimpMessagingTemplate> template;

    public void convertAndSendToUser(String userId, String destination, Object payload) {
        try {
            template.getObject().convertAndSendToUser(userId, destination, payload);
        } catch (RuntimeException e) {
            log.warn("Could not deliver {} to {}: {}", destination, userId, e.toString());
        }
    }

    public void convertAndSend(String destination, Object payload) {
        try {
            template.getObject().convertAndSend(destination, payload);
        } catch (RuntimeException e) {
            log.warn("Could not deliver {}: {}", destination, e.toString());
        }
    }
}
