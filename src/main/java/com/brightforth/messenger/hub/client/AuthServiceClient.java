package com.brightforth.messenger.hub.client;

import com.brightforth.messenger.hub.dto.request.UserEmailRequest;
import com.brightforth.messenger.hub.dto.response.SocialStatusResponse;
import com.brightforth.messenger.hub.dto.response.UserSummaryResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.List;

/**
 * Brightforth auth-service, seen from the messenger.
 *
 * The messenger owns chats, messages, groups, statuses and calls. Everything about who a person is stays in
 * auth-service and is read through its /directory endpoints, always with the caller's own bearer token, so a person
 * only sees what any signed-in person can see. The one exception is the notification email, which is a service to
 * service call protected by the shared INTERNAL_API_KEY.
 */
@FeignClient(name = "auth-service", url = "${auth.service.url:http://localhost:9101}")
public interface AuthServiceClient {

    // ---- Who is calling, and who is that person ---------------------------------

    @GetMapping("/api/v1/directory/me")
    UserSummaryResponse getCurrentUser(@RequestHeader("Authorization") String token);

    @GetMapping("/api/v1/directory/users/{userId}")
    UserSummaryResponse getUserSummary(@PathVariable String userId,
                                       @RequestHeader("Authorization") String token);

    @GetMapping("/api/v1/directory/search")
    List<UserSummaryResponse> searchUsers(@RequestParam String query,
                                          @RequestHeader("Authorization") String token);

    @GetMapping("/api/v1/directory/users")
    List<UserSummaryResponse> getAllUsers(@RequestHeader("Authorization") String token);

    // ---- The follow graph that statuses are shared along ------------------------

    @GetMapping("/api/v1/directory/me/following")
    List<UserSummaryResponse> getMyFollowing(@RequestHeader("Authorization") String token);

    @GetMapping("/api/v1/directory/me/followers")
    List<UserSummaryResponse> getMyFollowers(@RequestHeader("Authorization") String token);

    /** Answers {"following": true|false}: does the caller follow the target person. */
    @GetMapping("/api/v1/directory/follows/{targetId}")
    SocialStatusResponse getFollowStatus(@PathVariable String targetId,
                                         @RequestHeader("Authorization") String token);

    // ---- Email (internal, protected by the shared service key) ------------------

    /** Asks auth-service to email one user. The address never leaves auth-service. */
    @PostMapping("/internal/notifications/email")
    void sendUserEmail(@RequestBody UserEmailRequest request,
                       @RequestHeader("X-Internal-Api-Key") String apiKey);
}
