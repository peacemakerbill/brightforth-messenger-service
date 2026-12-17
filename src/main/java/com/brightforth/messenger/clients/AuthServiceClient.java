package com.brightforth.messenger.clients;

import com.brightforth.messenger.dto.response.SocialStatusResponse;
import com.brightforth.messenger.dto.response.UserSummaryResponse;
import java.util.List;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.service.annotation.GetExchange;
import org.springframework.web.service.annotation.HttpExchange;

/**
 * The auth service's directory, seen from the messenger. Every call carries the caller's own bearer token, so a person
 * only sees what any signed-in person can see. Service-to-service calls are in {@link AuthInternalClient}.
 */
@HttpExchange("/api/v1/directory")
public interface AuthServiceClient {

    @GetExchange("/me")
    UserSummaryResponse getCurrentUser(@RequestHeader("Authorization") String token);

    @GetExchange("/users/{userId}")
    UserSummaryResponse getUserSummary(@PathVariable("userId") String userId,
                                       @RequestHeader("Authorization") String token);

    @GetExchange("/search")
    List<UserSummaryResponse> searchUsers(@RequestParam("query") String query,
                                          @RequestHeader("Authorization") String token);

    @GetExchange("/users")
    List<UserSummaryResponse> getAllUsers(@RequestHeader("Authorization") String token);

    @GetExchange("/me/following")
    List<UserSummaryResponse> getMyFollowing(@RequestHeader("Authorization") String token);

    @GetExchange("/me/followers")
    List<UserSummaryResponse> getMyFollowers(@RequestHeader("Authorization") String token);

    /** Answers {"following": true|false}: does the caller follow the target person. */
    @GetExchange("/follows/{targetId}")
    SocialStatusResponse getFollowStatus(@PathVariable("targetId") String targetId,
                                         @RequestHeader("Authorization") String token);
}
