# Messenger Service: all routes

Generated from the controllers. Request and response bodies are in the Postman collection and the source.

## AttachmentController

| Method | Path |
|---|---|
| `POST` | `/api/v1/attachments` |
| `GET` | `/api/v1/attachments/{attachmentId}/content` |

## CallController

| Method | Path |
|---|---|
| `POST` | `/api/v1/calls` |
| `POST` | `/api/v1/calls/links` |
| `GET` | `/api/v1/calls/links/{code}` |
| `POST` | `/api/v1/calls/links/{code}/join` |
| `GET` | `/api/v1/calls` |
| `GET` | `/api/v1/calls/active` |
| `GET` | `/api/v1/calls/{id}` |
| `DELETE` | `/api/v1/calls/{id}` |
| `DELETE` | `/api/v1/calls` |
| `POST` | `/api/v1/calls/{id}/join` |
| `POST` | `/api/v1/calls/{id}/decline` |
| `POST` | `/api/v1/calls/{id}/leave` |
| `POST` | `/api/v1/calls/{id}/end` |
| `POST` | `/api/v1/calls/{id}/invite` |
| `POST` | `/api/v1/calls/{id}/participants/{userId}/mute` |
| `POST` | `/api/v1/calls/{id}/mute-all` |
| `POST` | `/api/v1/calls/{id}/participants/{userId}/remove` |
| `POST` | `/api/v1/calls/{id}/participants/{userId}/role` |
| `POST` | `/api/v1/calls/{id}/lock` |
| `GET` | `/api/v1/calls/{id}/messages` |
| `POST` | `/api/v1/calls/{id}/messages` |
| `POST` | `/api/v1/calls/{id}/recording/start` |
| `POST` | `/api/v1/calls/{id}/recording/stop` |
| `GET` | `/api/v1/calls/{id}/recordings` |
| `DELETE` | `/api/v1/calls/{id}/recordings/{recordingId}` |
| `GET` | `/api/v1/calls/recordings/{recordingId}/file` |

## CallServerController

| Method | Path |
|---|---|
| `GET` | `/api/v1/call-server` |
| `POST` | `/api/v1/call-server/start` |
| `POST` | `/api/v1/call-server/repair` |

## CallSettingsController

| Method | Path |
|---|---|
| `GET` | `/api/v1/call-settings` |
| `PUT` | `/api/v1/call-settings/recording` |

## CallWebhookController

| Method | Path |
|---|---|
| `POST` | `/api/v1/calls/livekit-webhook` |

## ChatController

| Method | Path |
|---|---|
| `POST` | `/api/v1/chats/private` |
| `GET` | `/api/v1/chats` |
| `DELETE` | `/api/v1/chats/{chatId}` |
| `POST` | `/api/v1/chats/{chatId}/read` |
| `POST` | `/api/v1/chats/{chatId}/unread` |

## ConsoleController

| Method | Path |
|---|---|
| `GET` | `/console` |
| `GET` | `/console/` |
| `GET` | `/console/{name}` |

## DataExportController

| Method | Path |
|---|---|
| `GET` | `/api/v1/privacy/export` |

## Erasure

| Method | Path |
|---|---|
| `POST` | `/internal/privacy/sweep` |

## GroupController

| Method | Path |
|---|---|
| `POST` | `/api/v1/groups` |
| `GET` | `/api/v1/groups/{groupId}` |
| `GET` | `/api/v1/groups/my-groups` |
| `GET` | `/api/v1/groups/{groupId}/members` |
| `POST` | `/api/v1/groups/{groupId}/members/bulk` |
| `DELETE` | `/api/v1/groups/{groupId}/members/bulk` |
| `POST` | `/api/v1/groups/{groupId}/members` |
| `DELETE` | `/api/v1/groups/{groupId}/members/{userId}` |
| `POST` | `/api/v1/groups/{groupId}/leave` |
| `POST` | `/api/v1/groups/{groupId}/admins/bulk` |
| `DELETE` | `/api/v1/groups/{groupId}/admins/bulk` |
| `POST` | `/api/v1/groups/{groupId}/admins` |
| `DELETE` | `/api/v1/groups/{groupId}/admins/{userId}` |
| `POST` | `/api/v1/groups/{groupId}/transfer-admin` |
| `PUT` | `/api/v1/groups/{groupId}/name` |
| `PUT` | `/api/v1/groups/{groupId}/description` |
| `POST` | `/api/v1/groups/{groupId}/photo` |

## GroupInviteController

| Method | Path |
|---|---|
| `GET` | `/api/v1/groups/{groupId}/invite` |
| `POST` | `/api/v1/groups/{groupId}/invite` |
| `DELETE` | `/api/v1/groups/{groupId}/invite` |
| `GET` | `/api/v1/groups/{groupId}/invite/qr` |
| `GET` | `/api/v1/group-invites/{code}` |
| `POST` | `/api/v1/group-invites/{code}/join` |

## InternalChatController

| Method | Path |
|---|---|
| `POST` | `/internal/chats/direct` |

## MediaController

| Method | Path |
|---|---|
| `POST` | `/api/v1/media/upload` |
| `GET` | `/api/v1/media/files/{folder}/{month}/{name:.+}` |

## MessageController

| Method | Path |
|---|---|
| `POST` | `/api/v1/messages` |
| `POST` | `/api/v1/messages/{messageId}/reply` |
| `GET` | `/api/v1/messages/chat/{chatId}` |
| `POST` | `/api/v1/messages/read/{messageId}` |
| `GET` | `/api/v1/messages/settings` |
| `PUT` | `/api/v1/messages/{messageId}/location` |
| `DELETE` | `/api/v1/messages/{messageId}/location` |
| `GET` | `/api/v1/messages/location/live/mine` |
| `PUT` | `/api/v1/messages/{messageId}` |
| `PUT` | `/api/v1/messages/{messageId}/reaction` |
| `DELETE` | `/api/v1/messages/{messageId}/reaction` |
| `DELETE` | `/api/v1/messages/{messageId}` |
| `DELETE` | `/api/v1/messages/{messageId}/me` |

## MessengerController

| Method | Path |
|---|---|
| `POST` | `/api/v1/conversations` |
| `GET` | `/api/v1/conversations` |
| `GET` | `/api/v1/conversations/{id}/messages` |
| `POST` | `/api/v1/conversations/{id}/messages` |
| `POST` | `/api/v1/conversations/{id}/call` |
| `POST` | `/api/v1/meetings` |
| `GET` | `/api/v1/meetings` |
| `POST` | `/api/v1/meetings/{id}/token` |

## NotificationController

| Method | Path |
|---|---|
| `GET` | `/api/v1/notifications` |
| `GET` | `/api/v1/notifications/unread-count` |
| `POST` | `/api/v1/notifications/{id}/read` |
| `POST` | `/api/v1/notifications/read-all` |
| `DELETE` | `/api/v1/notifications/{id}` |
| `DELETE` | `/api/v1/notifications` |

## OldChatsMigration

| Method | Path |
|---|---|
| `POST` | `/internal/migrate/conversations` |

## RichMessaging

| Method | Path |
|---|---|
| `GET` | `/api/v1/chats/{chatId}/search` |
| `GET` | `/api/v1/chats/{chatId}/pins` |
| `PUT` | `/api/v1/chats/{chatId}/pins/{messageId}` |
| `DELETE` | `/api/v1/chats/{chatId}/pins/{messageId}` |
| `GET` | `/api/v1/starred` |
| `PUT` | `/api/v1/starred/{messageId}` |
| `DELETE` | `/api/v1/starred/{messageId}` |
| `GET` | `/api/v1/chats/{chatId}/preferences` |
| `PUT` | `/api/v1/chats/{chatId}/mute` |
| `PUT` | `/api/v1/chats/{chatId}/disappearing` |
| `POST` | `/internal/disappearing/sweep` |

## SafetyController

| Method | Path |
|---|---|
| `GET` | `/api/v1/blocks` |
| `PUT` | `/api/v1/blocks/{userId}` |
| `DELETE` | `/api/v1/blocks/{userId}` |
| `GET` | `/api/v1/blocks/chat/{chatId}` |
| `POST` | `/api/v1/reports` |
| `GET` | `/api/v1/moderation/reports` |
| `POST` | `/api/v1/moderation/reports/{id}` |

## StatusController

| Method | Path |
|---|---|
| `GET` | `/api/v1/status/settings` |
| `POST` | `/api/v1/status` |
| `GET` | `/api/v1/status/feed` |
| `GET` | `/api/v1/status/mine` |
| `GET` | `/api/v1/status/mine/past` |
| `GET` | `/api/v1/status/user/{userId}` |
| `GET` | `/api/v1/status/user/{userId}/past` |
| `GET` | `/api/v1/status/{statusId}` |
| `POST` | `/api/v1/status/{statusId}/view` |
| `PUT` | `/api/v1/status/{statusId}/like` |
| `DELETE` | `/api/v1/status/{statusId}/like` |
| `PUT` | `/api/v1/status/{statusId}/reaction` |
| `DELETE` | `/api/v1/status/{statusId}/reaction` |
| `GET` | `/api/v1/status/{statusId}/comments` |
| `POST` | `/api/v1/status/{statusId}/comments` |
| `DELETE` | `/api/v1/status/{statusId}/comments/{commentId}` |
| `GET` | `/api/v1/status/{statusId}/insights` |
| `DELETE` | `/api/v1/status/{statusId}` |

## StorageSettingsController

| Method | Path |
|---|---|
| `GET` | `/api/v1/storage-settings` |
| `GET` | `/api/v1/storage-settings/browse` |
| `POST` | `/api/v1/storage-settings/folders` |
| `POST` | `/api/v1/storage-settings/attachments/check` |
| `PUT` | `/api/v1/storage-settings/attachments` |
| `DELETE` | `/api/v1/storage-settings/attachments` |
| `POST` | `/api/v1/storage-settings/recordings/check` |
| `PUT` | `/api/v1/storage-settings/recordings` |
| `DELETE` | `/api/v1/storage-settings/recordings` |

## UserController

| Method | Path |
|---|---|
| `GET` | `/api/v1/users/me` |
| `GET` | `/api/v1/users/search` |
| `GET` | `/api/v1/users` |
| `GET` | `/api/v1/users/{userId}` |

## WebConfig

| Method | Path |
|---|---|
| `GET` | `/health` |
