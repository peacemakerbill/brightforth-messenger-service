# Messenger Service: all routes

144 routes, read from the controllers of this service. The same list is in the Postman collection in [`postman/`](../postman/) and, with a request form for each route, in the **All endpoints** tab of the console at `http://localhost:9103/console`.

How to read the tables:

- **Access** says who may call the route. *Public* needs no sign-in. *Signed in* needs a bearer token from the auth service. A role name (for example `ADMIN` or `MODERATOR`) needs a token that carries it. *Internal* is for other Brightforth services and needs the `X-Internal-Api-Key` header.
- **Body** lists the top-level fields of a JSON request. Routes that take a file use `multipart/form-data` and say so.
- A path part in braces, such as `{userId}`, is replaced by an id. A query parameter shows its default in brackets, and optional ones say so.

## Contents

- [Attachments](#attachments) (2)
- [Blocks](#blocks) (4)
- [Call server](#call-server) (3)
- [Call settings](#call-settings) (2)
- [Calls](#calls) (32)
- [Chats](#chats) (12)
- [Group invites](#group-invites) (2)
- [Groups](#groups) (21)
- [Health](#health) (1)
- [Internal (service to service)](#internal-service-to-service) (4)
- [Media](#media) (2)
- [Messages](#messages) (14)
- [Moderation](#moderation) (2)
- [Notifications](#notifications) (6)
- [Privacy](#privacy) (1)
- [Reports](#reports) (1)
- [Starred](#starred) (3)
- [Status](#status) (19)
- [Storage settings](#storage-settings) (9)
- [Users](#users) (4)

## Attachments

| Method | Path | Access | What it does | Body |
|---|---|---|---|---|
| `POST` | `/api/v1/attachments` | signed in | Step 1 of sending a file. Query `chatId`. | multipart: `file` |
| `GET` | `/api/v1/attachments/{attachmentId}/content` | public | Download or stream. Query `exp` (optional). Query `sig` (optional). |  |

## Blocks

| Method | Path | Access | What it does | Body |
|---|---|---|---|---|
| `GET` | `/api/v1/blocks` | signed in | List. |  |
| `GET` | `/api/v1/blocks/chat/{chatId}` | signed in | For the chat screen: who the other person is, and whether I have blocked them. |  |
| `DELETE` | `/api/v1/blocks/{userId}` | signed in | Unblock. |  |
| `PUT` | `/api/v1/blocks/{userId}` | signed in | Block. |  |

## Call server

| Method | Path | Access | What it does | Body |
|---|---|---|---|---|
| `GET` | `/api/v1/call-server` | signed in | Status. |  |
| `POST` | `/api/v1/call-server/repair` | signed in | Repair. |  |
| `POST` | `/api/v1/call-server/start` | signed in | Start. |  |

## Call settings

| Method | Path | Access | What it does | Body |
|---|---|---|---|---|
| `GET` | `/api/v1/call-settings` | signed in | Get. |  |
| `PUT` | `/api/v1/call-settings/recording` | signed in | Administrators only: turns call recording on or off for everyone. | `enabled` |

## Calls

| Method | Path | Access | What it does | Body |
|---|---|---|---|---|
| `DELETE` | `/api/v1/calls` | signed in | Clears the signed-in person's whole call history. |  |
| `GET` | `/api/v1/calls` | signed in | The signed-in person's calls, newest first. Query `limit` [30] (optional). |  |
| `POST` | `/api/v1/calls` | signed in | Calls the people in a chat. | `chatId`, `type` |
| `GET` | `/api/v1/calls/active` | signed in | The call running in a chat right now, for the join banner. Query `chatId`. |  |
| `POST` | `/api/v1/calls/links` | signed in | Makes a call link. |  |
| `GET` | `/api/v1/calls/links/mine` | signed in | The links the signed-in person made, newest first, with how each one stands. |  |
| `GET` | `/api/v1/calls/links/{code}` | signed in | What a person sees before joining from a link. |  |
| `POST` | `/api/v1/calls/links/{code}/join` | signed in | Join by link. |  |
| `DELETE` | `/api/v1/calls/links/{id}` | signed in | Removes a link from the signed-in person's list. |  |
| `PUT` | `/api/v1/calls/links/{id}` | signed in | Names a link, or clears its name. | `title` |
| `POST` | `/api/v1/calls/links/{id}/extend` | signed in | Makes a link last longer, or opens one that ran out again. |  |
| `POST` | `/api/v1/calls/links/{id}/revoke` | signed in | Stops a link working now. |  |
| `POST` | `/api/v1/calls/livekit-webhook` | public | Receive. |  |
| `GET` | `/api/v1/calls/recordings/{recordingId}/file` | public | The video itself, from the signed playUrl of a recording (exp and sig). Query `exp` (optional). Query `sig` (optional). |  |
| `DELETE` | `/api/v1/calls/{id}` | signed in | Removes one finished call from the signed-in person's history. |  |
| `GET` | `/api/v1/calls/{id}` | signed in | Get. |  |
| `POST` | `/api/v1/calls/{id}/decline` | signed in | Decline. |  |
| `POST` | `/api/v1/calls/{id}/end` | signed in | A host ends the call for everyone. |  |
| `POST` | `/api/v1/calls/{id}/invite` | signed in | Adds people to the call and rings them. | `userIds` |
| `POST` | `/api/v1/calls/{id}/join` | signed in | Answers a ringing call, or joins a running one. |  |
| `POST` | `/api/v1/calls/{id}/leave` | signed in | Hangs up. |  |
| `POST` | `/api/v1/calls/{id}/lock` | signed in | Lock. | `locked` |
| `GET` | `/api/v1/calls/{id}/messages` | signed in | ------------------------------------------------------------- call chat Query `limit` [100] (optional). |  |
| `POST` | `/api/v1/calls/{id}/messages` | signed in | Send message. | `text` |
| `POST` | `/api/v1/calls/{id}/mute-all` | signed in | Mute all. |  |
| `POST` | `/api/v1/calls/{id}/participants/{userId}/mute` | signed in | Mute. |  |
| `POST` | `/api/v1/calls/{id}/participants/{userId}/remove` | signed in | Remove. |  |
| `POST` | `/api/v1/calls/{id}/participants/{userId}/role` | signed in | COHOST, MEMBER, or HOST (hands the host role over). | `role` |
| `POST` | `/api/v1/calls/{id}/recording/start` | signed in | A host or co-host starts recording the call. |  |
| `POST` | `/api/v1/calls/{id}/recording/stop` | signed in | A host or co-host stops the recording. |  |
| `GET` | `/api/v1/calls/{id}/recordings` | signed in | The recordings of a call, newest first. |  |
| `DELETE` | `/api/v1/calls/{id}/recordings/{recordingId}` | signed in | Delete recording. |  |

## Chats

| Method | Path | Access | What it does | Body |
|---|---|---|---|---|
| `GET` | `/api/v1/chats` | signed in | Get all chats for current user |  |
| `POST` | `/api/v1/chats/private` | signed in | Create or Get Private Chat POST /api/chats/private Returns 201 Created with a "Chat created successfully." message when a new chat is created, or 200 OK with an "already exists" message when the chat was found and reused - so the client. | `otherUserId` |
| `DELETE` | `/api/v1/chats/{chatId}` | signed in | Delete/Archive chat |  |
| `PUT` | `/api/v1/chats/{chatId}/disappearing` | signed in | Disappearing. | `seconds` |
| `PUT` | `/api/v1/chats/{chatId}/mute` | signed in | Mute. | `muted` |
| `GET` | `/api/v1/chats/{chatId}/pins` | signed in | Pins. |  |
| `DELETE` | `/api/v1/chats/{chatId}/pins/{messageId}` | signed in | Unpin. |  |
| `PUT` | `/api/v1/chats/{chatId}/pins/{messageId}` | signed in | Pin. |  |
| `GET` | `/api/v1/chats/{chatId}/preferences` | signed in | Preferences. |  |
| `POST` | `/api/v1/chats/{chatId}/read` | signed in | Mark every message in the chat as read by the caller. |  |
| `GET` | `/api/v1/chats/{chatId}/search` | signed in | Search. Query `q`. |  |
| `POST` | `/api/v1/chats/{chatId}/unread` | signed in | Flag the chat as unread for the caller, like "mark as unread" in WhatsApp. |  |

## Group invites

| Method | Path | Access | What it does | Body |
|---|---|---|---|---|
| `GET` | `/api/v1/group-invites/{code}` | signed in | What the link leads to. |  |
| `POST` | `/api/v1/group-invites/{code}/join` | signed in | Joins the group. |  |

## Groups

| Method | Path | Access | What it does | Body |
|---|---|---|---|---|
| `POST` | `/api/v1/groups` | signed in | Create a group. Query `name`. Query `description` (optional). Query `memberIds` (optional). |  |
| `GET` | `/api/v1/groups/my-groups` | signed in | Get my groups. |  |
| `GET` | `/api/v1/groups/{groupId}` | signed in | One group with its chat id and members. |  |
| `POST` | `/api/v1/groups/{groupId}/admins` | signed in | Add admin. Query `userId`. |  |
| `DELETE` | `/api/v1/groups/{groupId}/admins/bulk` | signed in | Remove admins bulk. |  |
| `POST` | `/api/v1/groups/{groupId}/admins/bulk` | signed in | ----------------------------------------------------------------- admins |  |
| `DELETE` | `/api/v1/groups/{groupId}/admins/{userId}` | signed in | Remove admin. |  |
| `PUT` | `/api/v1/groups/{groupId}/description` | signed in | Update group description. Query `description`. |  |
| `DELETE` | `/api/v1/groups/{groupId}/invite` | signed in | Revoke invite. |  |
| `GET` | `/api/v1/groups/{groupId}/invite` | signed in | The group's working link, or 404 INVITE_NOT_FOUND when it has none. |  |
| `POST` | `/api/v1/groups/{groupId}/invite` | signed in | Makes a new link and revokes the old one. Query `expiresInHours` (optional). Query `maxUses` (optional). |  |
| `GET` | `/api/v1/groups/{groupId}/invite/qr` | signed in | The working link as a QR code PNG. Query `size` [320] (optional). |  |
| `POST` | `/api/v1/groups/{groupId}/leave` | signed in | Leave group. Query `newOwnerId` (optional). |  |
| `GET` | `/api/v1/groups/{groupId}/members` | signed in | Get group members. |  |
| `POST` | `/api/v1/groups/{groupId}/members` | signed in | Add member. Query `userId`. |  |
| `DELETE` | `/api/v1/groups/{groupId}/members/bulk` | signed in | Remove members bulk. |  |
| `POST` | `/api/v1/groups/{groupId}/members/bulk` | signed in | ---------------------------------------------------------------- members |  |
| `DELETE` | `/api/v1/groups/{groupId}/members/{userId}` | signed in | Remove member. |  |
| `PUT` | `/api/v1/groups/{groupId}/name` | signed in | ---------------------------------------------------------------- details Query `name`. |  |
| `POST` | `/api/v1/groups/{groupId}/photo` | signed in | Upload group photo. | multipart: `file` |
| `POST` | `/api/v1/groups/{groupId}/transfer-admin` | signed in | Transfer admin. Query `newAdminId`. |  |

## Health

| Method | Path | Access | What it does | Body |
|---|---|---|---|---|
| `GET` | `/health` | public | Health. |  |

## Internal (service to service)

| Method | Path | Access | What it does | Body |
|---|---|---|---|---|
| `POST` | `/internal/chats/direct` | internal | Direct. | `userIdA`, `emailA`, `userIdB`, `emailB` |
| `POST` | `/internal/disappearing/sweep` | internal | Sweep now. Query `aheadSeconds` [0] (optional). |  |
| `POST` | `/internal/migrate/conversations` | internal | Now. |  |
| `POST` | `/internal/privacy/sweep` | internal | Now. |  |

## Media

| Method | Path | Access | What it does | Body |
|---|---|---|---|---|
| `GET` | `/api/v1/media` | signed in | Public read for files returned by the upload endpoints (group photos and the like). |  |
| `POST` | `/api/v1/media/upload` | signed in | Stores a file and returns its public URL. Query `type` [images] (optional). | multipart: `file` |

## Messages

| Method | Path | Access | What it does | Body |
|---|---|---|---|---|
| `POST` | `/api/v1/messages` | signed in | Send text, or an already uploaded file by attachmentId (JSON). | `chatId`, `content` |
| `GET` | `/api/v1/messages/chat/{chatId}` | signed in | Get messages. Query `page` [0] (optional). Query `size` [50] (optional). |  |
| `GET` | `/api/v1/messages/location/live/mine` | signed in | The live locations you are still sharing, so the app can carry on sending your position after it was closed. |  |
| `POST` | `/api/v1/messages/read/{messageId}` | signed in | Mark as read. |  |
| `GET` | `/api/v1/messages/settings` | signed in | Message settings the client needs, such as how long a sent message can be edited and how long a live location can last. |  |
| `DELETE` | `/api/v1/messages/{messageId}` | signed in | Delete for everyone. |  |
| `PUT` | `/api/v1/messages/{messageId}` | signed in | Edit your own message within the edit window. | `content` |
| `POST` | `/api/v1/messages/{messageId}/forward` | signed in | Sends a copy of a message to one or more of your chats. | `chatIds` |
| `DELETE` | `/api/v1/messages/{messageId}/location` | signed in | Stops sharing a live location now. |  |
| `PUT` | `/api/v1/messages/{messageId}/location` | signed in | Moves a live location to where you are now. | `latitude`, `longitude`, `accuracyMeters` |
| `DELETE` | `/api/v1/messages/{messageId}/me` | signed in | Delete for me. |  |
| `DELETE` | `/api/v1/messages/{messageId}/reaction` | signed in | Remove your reaction from a message. |  |
| `PUT` | `/api/v1/messages/{messageId}/reaction` | signed in | React to a message with an emoji. | `emoji` |
| `POST` | `/api/v1/messages/{messageId}/reply` | signed in | Reply json. | `chatId`, `content` |

## Moderation

| Method | Path | Access | What it does | Body |
|---|---|---|---|---|
| `GET` | `/api/v1/moderation/reports` | MODERATOR or ADMIN | Queue. Query `status` [OPEN] (optional). |  |
| `POST` | `/api/v1/moderation/reports/{id}` | MODERATOR or ADMIN | Decide. | `action` |

## Notifications

| Method | Path | Access | What it does | Body |
|---|---|---|---|---|
| `DELETE` | `/api/v1/notifications` | signed in | Removes all of the person's notifications. |  |
| `GET` | `/api/v1/notifications` | signed in | The newest first. Query `limit` [50] (optional). |  |
| `POST` | `/api/v1/notifications/read-all` | signed in | Mark all read. |  |
| `GET` | `/api/v1/notifications/unread-count` | signed in | Unread count. |  |
| `DELETE` | `/api/v1/notifications/{id}` | signed in | Delete. |  |
| `POST` | `/api/v1/notifications/{id}/read` | signed in | Mark read. |  |

## Privacy

| Method | Path | Access | What it does | Body |
|---|---|---|---|---|
| `GET` | `/api/v1/privacy/export` | signed in | Export. |  |

## Reports

| Method | Path | Access | What it does | Body |
|---|---|---|---|---|
| `POST` | `/api/v1/reports` | signed in | Report. | `kind`, `targetId`, `reason` |

## Starred

| Method | Path | Access | What it does | Body |
|---|---|---|---|---|
| `GET` | `/api/v1/starred` | signed in | Starred. |  |
| `DELETE` | `/api/v1/starred/{messageId}` | signed in | Unstar. |  |
| `PUT` | `/api/v1/starred/{messageId}` | signed in | Star. |  |

## Status

| Method | Path | Access | What it does | Body |
|---|---|---|---|---|
| `POST` | `/api/v1/status` | signed in | Post a text status. | `text`, `backgroundColor`, `durationHours` |
| `GET` | `/api/v1/status/feed` | signed in | New statuses: what the people you follow have posted, grouped by person, unseen first. |  |
| `GET` | `/api/v1/status/mine` | signed in | Your own statuses that are still showing, with views, likes, reactions and comments. |  |
| `GET` | `/api/v1/status/mine/past` | signed in | Your past statuses: the ones that have disappeared, newest first, with everything people did on them. Query `page` [0] (optional). Query `size` [20] (optional). |  |
| `GET` | `/api/v1/status/settings` | signed in | What the composer needs: the longest a status can stay and the length limits. |  |
| `PUT` | `/api/v1/status/settings` | signed in | Administrators only: sets the longest video that can be posted. | `maxVideoSeconds` |
| `GET` | `/api/v1/status/user/{userId}` | signed in | One person's statuses that are still showing. |  |
| `GET` | `/api/v1/status/user/{userId}/past` | signed in | One person's past statuses. Query `page` [0] (optional). Query `size` [20] (optional). |  |
| `DELETE` | `/api/v1/status/{statusId}` | signed in | Owner only. |  |
| `GET` | `/api/v1/status/{statusId}` | signed in | Get. |  |
| `GET` | `/api/v1/status/{statusId}/comments` | signed in | Comments. |  |
| `POST` | `/api/v1/status/{statusId}/comments` | signed in | Comment. | `content` |
| `DELETE` | `/api/v1/status/{statusId}/comments/{commentId}` | signed in | The author of a comment or the owner of the status can delete it. |  |
| `GET` | `/api/v1/status/{statusId}/insights` | signed in | Owner only: who viewed, liked and reacted, reaction totals and the comments. |  |
| `DELETE` | `/api/v1/status/{statusId}/like` | signed in | Unlike. |  |
| `PUT` | `/api/v1/status/{statusId}/like` | signed in | Like. |  |
| `DELETE` | `/api/v1/status/{statusId}/reaction` | signed in | Remove reaction. |  |
| `PUT` | `/api/v1/status/{statusId}/reaction` | signed in | React with an emoji. | `emoji` |
| `POST` | `/api/v1/status/{statusId}/view` | signed in | Call when you open a status. |  |

## Storage settings

| Method | Path | Access | What it does | Body |
|---|---|---|---|---|
| `GET` | `/api/v1/storage-settings` | signed in | Get. |  |
| `DELETE` | `/api/v1/storage-settings/attachments` | signed in | Reset attachments. |  |
| `PUT` | `/api/v1/storage-settings/attachments` | signed in | Save attachments. | `mode`, `root`, `networkMountPath`, `networkDirectory`, `networkRequireMount` |
| `POST` | `/api/v1/storage-settings/attachments/check` | signed in | Tries the settings without saving them. | `mode`, `root`, `networkMountPath`, `networkDirectory`, `networkRequireMount` |
| `GET` | `/api/v1/storage-settings/browse` | signed in | The folders inside path. Query `path` (optional). |  |
| `POST` | `/api/v1/storage-settings/folders` | signed in | Makes a folder from the picker and returns it, ready to open. | `parent`, `name` |
| `DELETE` | `/api/v1/storage-settings/recordings` | signed in | Reset recordings. |  |
| `PUT` | `/api/v1/storage-settings/recordings` | signed in | Save recordings. | `subfolder`, `minFreeMb` |
| `POST` | `/api/v1/storage-settings/recordings/check` | signed in | ---------------------------------------------------------------- call recordings | `subfolder`, `minFreeMb` |

## Users

| Method | Path | Access | What it does | Body |
|---|---|---|---|---|
| `GET` | `/api/v1/users` | signed in | Get all users. Query `page` [0] (optional). Query `size` [50] (optional). Query `includeSelf` [false] (optional). |  |
| `GET` | `/api/v1/users/me` | signed in | The caller's own profile, with the real user id (the JWT subject is the username). |  |
| `GET` | `/api/v1/users/search` | signed in | Search users. Query `query`. Query `includeSelf` [false] (optional). |  |
| `GET` | `/api/v1/users/{userId}` | signed in | Get user profile. |  |
