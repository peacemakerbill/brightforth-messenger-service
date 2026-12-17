package com.brightforth.messenger.clients;

import com.brightforth.messenger.dto.request.UserEmailRequest;
import java.util.Map;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.service.annotation.GetExchange;
import org.springframework.web.service.annotation.HttpExchange;
import org.springframework.web.service.annotation.PostExchange;

/** The auth service's internal endpoints. The shared service key is added by {@link HttpClients#internal}. */
@HttpExchange("/internal")
public interface AuthInternalClient {

    /** Asks auth to email one user. The address never leaves auth. */
    @PostExchange(url = "/notifications/email", contentType = "application/json")
    void sendUserEmail(@RequestBody UserEmailRequest request);

    /** Asks auth, which holds device tokens, to send a push notification. */
    @PostExchange(url = "/push", contentType = "application/json")
    void push(@RequestBody Map<String, Object> notification);

    /** Ids of accounts that have been erased, one per line. */
    @GetExchange(url = "/erasures", accept = "text/plain")
    String erasures();
}
