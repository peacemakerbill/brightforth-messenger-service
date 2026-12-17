package com.brightforth.messenger.controllers.api;

import com.brightforth.messenger.clients.AuthServiceClient;
import com.brightforth.messenger.dto.request.CreateChatRequest;
import com.brightforth.messenger.dto.response.ChatResponse;
import com.brightforth.messenger.dto.response.UserSummaryResponse;
import com.brightforth.messenger.exceptions.DownstreamServiceException;
import com.brightforth.messenger.services.ChatService;
import com.brightforth.messenger.services.MessageService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api/v1/chats")
@RequiredArgsConstructor
public class ChatController {

    private final ChatService chatService;
    private final com.brightforth.messenger.services.Blocks blocks;
    private final MessageService messageService;
    private final AuthServiceClient authServiceClient;

    /**
     * Create or Get Private Chat
     * POST /api/chats/private
     *
     * Returns 201 Created with a "Chat created successfully." message
     * when a new chat is created, or 200 OK with an
     * "already exists" message when the chat was found and reused -
     * so the client can distinguish the two cases instead of both
     * silently looking identical.
     */
    @PostMapping("/private")
    public ResponseEntity<ChatResponse> createPrivateChat(
            @RequestBody CreateChatRequest request,
            @RequestHeader("Authorization") String authHeader) {

        UserSummaryResponse currentUser = resolveCurrentUser(authHeader);
        String currentUserId = currentUser.getId();
        String currentUserEmail = currentUser.getEmail();

        String otherUserId = request.getOtherUserId();

        if (otherUserId == null || otherUserId.isBlank()) {
            throw new IllegalArgumentException("otherUserId is required");
        }
        if (otherUserId.equals(currentUserId)) {
            throw new IllegalArgumentException("You cannot create a chat with yourself");
        }

        // auth-service's /directory/users/{userId} now includes email (privacy
        // stripping was removed there) - resolve the other participant's
        // real email instead of hardcoding null.
        blocks.check(currentUserId, otherUserId);
        String otherUserEmail = resolveEmail(otherUserId, authHeader);

        ChatService.PrivateChatResult result =
                chatService.getOrCreatePrivateChat(currentUserId, currentUserEmail, otherUserId, otherUserEmail);

        ChatResponse response = new ChatResponse();
        response.setId(result.chatId());
        response.setChatType(com.brightforth.messenger.models.enums.ChatType.PRIVATE);
        response.setParticipantIds(List.of(currentUserId, otherUserId));
        response.setNewlyCreated(result.created());
        response.setMessage(result.created()
                ? "Chat created successfully."
                : "Chat already exists between these users.");

        log.info("Private chat {} between {} and {} (newly created: {})",
                result.chatId(), currentUserId, otherUserId, result.created());

        return result.created()
                ? ResponseEntity.status(org.springframework.http.HttpStatus.CREATED).body(response)
                : ResponseEntity.ok(response);
    }

    /**
     * Get all chats for current user
     */
    @GetMapping
    public ResponseEntity<List<ChatResponse>> getMyChats(@RequestHeader("Authorization") String authHeader) {
        UserSummaryResponse currentUser = resolveCurrentUser(authHeader);
        List<ChatResponse> chats = chatService.getUserChats(currentUser.getId(), authHeader, currentUser);
        return ResponseEntity.ok(chats);
    }

    /**
     * Delete/Archive chat
     */
    @DeleteMapping("/{chatId}")
    public ResponseEntity<Void> deleteChat(
            @PathVariable String chatId,
            @RequestHeader("Authorization") String authHeader) {

        String currentUserId = resolveCurrentUser(authHeader).getId();
        chatService.deleteChat(chatId, currentUserId);

        log.info("Chat {} deleted by user {}", chatId, currentUserId);
        return ResponseEntity.noContent().build();
    }

    /**
     * Mark every message in the chat as read by the caller. Called when a chat is opened.
     * Also clears a manual "mark as unread" flag. Returns how many messages were marked.
     */
    @PostMapping("/{chatId}/read")
    public ResponseEntity<Map<String, Object>> markChatRead(
            @PathVariable String chatId,
            @RequestHeader("Authorization") String authHeader) {

        String userId = resolveCurrentUser(authHeader).getId();
        int marked = messageService.markChatAsRead(chatId, userId);
        chatService.clearMarkedUnread(chatId, userId);
        return ResponseEntity.ok(Map.of("chatId", chatId, "marked", marked));
    }

    /** Flag the chat as unread for the caller, like "mark as unread" in WhatsApp. */
    @PostMapping("/{chatId}/unread")
    public ResponseEntity<Map<String, Object>> markChatUnread(
            @PathVariable String chatId,
            @RequestHeader("Authorization") String authHeader) {

        String userId = resolveCurrentUser(authHeader).getId();
        chatService.markChatUnread(chatId, userId);
        return ResponseEntity.ok(Map.of("chatId", chatId, "markedUnread", true));
    }

    // ==================== Helper Methods ====================

    /**
     * Resolves the real user profile (real Mongo ID + email) for whoever
     * owns this token, by calling auth-service's /directory/me.
     *
     * IMPORTANT: the JWT's subject claim is the user's EMAIL, not their
     * real ID (confirmed via JwtService.extractUsername -> Claims::getSubject).
     * Never use that value directly as a userId - it must be resolved
     * through auth-service.
     */
    private UserSummaryResponse resolveCurrentUser(String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            throw new RuntimeException("Missing or invalid Authorization header");
        }
        UserSummaryResponse user;
        try {
            user = authServiceClient.getCurrentUser(authHeader);
        } catch (org.springframework.web.client.RestClientException e) {
            throw new DownstreamServiceException("auth-service", "Failed to resolve current user", e);
        }
        if (user == null || user.getId() == null) {
            throw new RuntimeException("Unable to resolve current user from token");
        }
        return user;
    }

    /**
     * Resolves the email for a given real userId, used when we already
     * have the ID (e.g. otherUserId from the request body) and just need
     * the email to store alongside it.
     *
     * Only escalates on connection-level failures (auth-service actually
     * unreachable). An ordinary 4xx from auth-service (e.g. userId not
     * found) is not the same as "service unavailable" and is handled
     * leniently here - the chat can still be created with a null email,
     * to be healed later.
     */
    private String resolveEmail(String userId, String authHeader) {
        try {
            UserSummaryResponse summary = authServiceClient.getUserSummary(userId, authHeader);
            return summary != null ? summary.getEmail() : null;
        } catch (org.springframework.web.client.ResourceAccessException e) {
            throw new DownstreamServiceException("auth-service", "Failed to resolve user email", e);
        } catch (Exception e) {
            log.warn("Could not resolve email for userId {}: {}", userId, e.getMessage());
            return null;
        }
    }
}