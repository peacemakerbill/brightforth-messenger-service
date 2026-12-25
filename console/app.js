/* Generated from the controllers of this service: every endpoint, with its access rule and a sample request. */
const ENDPOINTS = [{"m":"POST","p":"/api/v1/attachments","g":"Attachments","d":"Step 1 of sending a file.","a":"signed in","b":null,"q":[["chatId",false,""]],"f":["file"]},{"m":"GET","p":"/api/v1/attachments/{attachmentId}/content","g":"Attachments","d":"Download or stream.","a":"public","b":null,"q":[["exp",true,""],["sig",true,""]],"f":[]},{"m":"GET","p":"/api/v1/blocks","g":"Blocks","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/blocks/chat/{chatId}","g":"Blocks","d":"For the chat screen: who the other person is, and whether I have blocked them.","a":"signed in","b":null,"q":[],"f":[]},{"m":"DELETE","p":"/api/v1/blocks/{userId}","g":"Blocks","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"PUT","p":"/api/v1/blocks/{userId}","g":"Blocks","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/call-server","g":"Call server","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/call-server/repair","g":"Call server","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/call-server/start","g":"Call server","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/call-settings","g":"Call settings","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"PUT","p":"/api/v1/call-settings/recording","g":"Call settings","d":"Administrators only: turns call recording on or off for everyone.","a":"signed in","b":{"enabled":true},"q":[],"f":[]},{"m":"DELETE","p":"/api/v1/calls","g":"Calls","d":"Clears the signed-in person's whole call history.","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/calls","g":"Calls","d":"The signed-in person's calls, newest first.","a":"signed in","b":null,"q":[["limit",true,"30"]],"f":[]},{"m":"POST","p":"/api/v1/calls","g":"Calls","d":"Calls the people in a chat.","a":"signed in","b":{"chatId":"{{chatId}}","type":"AUDIO"},"q":[],"f":[]},{"m":"GET","p":"/api/v1/calls/active","g":"Calls","d":"The call running in a chat right now, for the join banner.","a":"signed in","b":null,"q":[["chatId",false,""]],"f":[]},{"m":"POST","p":"/api/v1/calls/links","g":"Calls","d":"Makes a call link.","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/calls/links/mine","g":"Calls","d":"The links the signed-in person made, newest first, with how each one stands.","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/calls/links/{code}","g":"Calls","d":"What a person sees before joining from a link.","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/calls/links/{code}/join","g":"Calls","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"DELETE","p":"/api/v1/calls/links/{id}","g":"Calls","d":"Removes a link from the signed-in person's list.","a":"signed in","b":null,"q":[],"f":[]},{"m":"PUT","p":"/api/v1/calls/links/{id}","g":"Calls","d":"Names a link, or clears its name.","a":"signed in","b":{"title":"Example"},"q":[],"f":[]},{"m":"POST","p":"/api/v1/calls/links/{id}/extend","g":"Calls","d":"Makes a link last longer, or opens one that ran out again.","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/calls/links/{id}/revoke","g":"Calls","d":"Stops a link working now.","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/calls/livekit-webhook","g":"Calls","d":"","a":"public","b":{},"q":[],"f":[]},{"m":"GET","p":"/api/v1/calls/recordings/{recordingId}/file","g":"Calls","d":"The video itself, from the signed playUrl of a recording (exp and sig).","a":"public","b":null,"q":[["exp",true,""],["sig",true,""]],"f":[]},{"m":"DELETE","p":"/api/v1/calls/{id}","g":"Calls","d":"Removes one finished call from the signed-in person's history.","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/calls/{id}","g":"Calls","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/calls/{id}/decline","g":"Calls","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/calls/{id}/end","g":"Calls","d":"A host ends the call for everyone.","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/calls/{id}/invite","g":"Calls","d":"Adds people to the call and rings them.","a":"signed in","b":{"userIds":["{{userId}}"]},"q":[],"f":[]},{"m":"POST","p":"/api/v1/calls/{id}/join","g":"Calls","d":"Answers a ringing call, or joins a running one.","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/calls/{id}/leave","g":"Calls","d":"Hangs up.","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/calls/{id}/lock","g":"Calls","d":"","a":"signed in","b":{"locked":false},"q":[],"f":[]},{"m":"GET","p":"/api/v1/calls/{id}/messages","g":"Calls","d":"------------------------------------------------------------- call chat","a":"signed in","b":null,"q":[["limit",true,"100"]],"f":[]},{"m":"POST","p":"/api/v1/calls/{id}/messages","g":"Calls","d":"","a":"signed in","b":{"text":"Hello from Postman"},"q":[],"f":[]},{"m":"POST","p":"/api/v1/calls/{id}/mute-all","g":"Calls","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/calls/{id}/participants/{userId}/mute","g":"Calls","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/calls/{id}/participants/{userId}/remove","g":"Calls","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/calls/{id}/participants/{userId}/role","g":"Calls","d":"COHOST, MEMBER, or HOST (hands the host role over).","a":"signed in","b":{"role":"HOST"},"q":[],"f":[]},{"m":"POST","p":"/api/v1/calls/{id}/recording/start","g":"Calls","d":"A host or co-host starts recording the call.","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/calls/{id}/recording/stop","g":"Calls","d":"A host or co-host stops the recording.","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/calls/{id}/recordings","g":"Calls","d":"The recordings of a call, newest first.","a":"signed in","b":null,"q":[],"f":[]},{"m":"DELETE","p":"/api/v1/calls/{id}/recordings/{recordingId}","g":"Calls","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/chats","g":"Chats","d":"Get all chats for current user","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/chats/private","g":"Chats","d":"Create or Get Private Chat POST /api/chats/private Returns 201 Created with a \"Chat created successfully.\" message when a new chat is created, or 200 OK with an \"already exists\" message when the chat was found and.","a":"signed in","b":{"otherUserId":"{{otherUserId}}"},"q":[],"f":[]},{"m":"DELETE","p":"/api/v1/chats/{chatId}","g":"Chats","d":"Delete/Archive chat","a":"signed in","b":null,"q":[],"f":[]},{"m":"PUT","p":"/api/v1/chats/{chatId}/disappearing","g":"Chats","d":"","a":"signed in","b":{"seconds":1},"q":[],"f":[]},{"m":"PUT","p":"/api/v1/chats/{chatId}/mute","g":"Chats","d":"","a":"signed in","b":{"muted":false},"q":[],"f":[]},{"m":"GET","p":"/api/v1/chats/{chatId}/pins","g":"Chats","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"DELETE","p":"/api/v1/chats/{chatId}/pins/{messageId}","g":"Chats","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"PUT","p":"/api/v1/chats/{chatId}/pins/{messageId}","g":"Chats","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/chats/{chatId}/preferences","g":"Chats","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/chats/{chatId}/read","g":"Chats","d":"Mark every message in the chat as read by the caller.","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/chats/{chatId}/search","g":"Chats","d":"","a":"signed in","b":null,"q":[["q",false,""]],"f":[]},{"m":"POST","p":"/api/v1/chats/{chatId}/unread","g":"Chats","d":"Flag the chat as unread for the caller, like \"mark as unread\" in WhatsApp.","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/group-invites/{code}","g":"Group invites","d":"What the link leads to.","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/group-invites/{code}/join","g":"Group invites","d":"Joins the group.","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/groups","g":"Groups","d":"Create a group.","a":"signed in","b":null,"q":[["name",false,""],["description",true,""],["memberIds",true,""]],"f":[]},{"m":"GET","p":"/api/v1/groups/my-groups","g":"Groups","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/groups/{groupId}","g":"Groups","d":"One group with its chat id and members.","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/groups/{groupId}/admins","g":"Groups","d":"","a":"signed in","b":null,"q":[["userId",false,""]],"f":[]},{"m":"DELETE","p":"/api/v1/groups/{groupId}/admins/bulk","g":"Groups","d":"","a":"signed in","b":{},"q":[],"f":[]},{"m":"POST","p":"/api/v1/groups/{groupId}/admins/bulk","g":"Groups","d":"----------------------------------------------------------------- admins","a":"signed in","b":{},"q":[],"f":[]},{"m":"DELETE","p":"/api/v1/groups/{groupId}/admins/{userId}","g":"Groups","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"PUT","p":"/api/v1/groups/{groupId}/description","g":"Groups","d":"","a":"signed in","b":null,"q":[["description",false,""]],"f":[]},{"m":"DELETE","p":"/api/v1/groups/{groupId}/invite","g":"Groups","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/groups/{groupId}/invite","g":"Groups","d":"The group's working link, or 404 INVITE_NOT_FOUND when it has none.","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/groups/{groupId}/invite","g":"Groups","d":"Makes a new link and revokes the old one.","a":"signed in","b":null,"q":[["expiresInHours",true,""],["maxUses",true,""]],"f":[]},{"m":"GET","p":"/api/v1/groups/{groupId}/invite/qr","g":"Groups","d":"The working link as a QR code PNG.","a":"signed in","b":null,"q":[["size",true,"320"]],"f":[]},{"m":"POST","p":"/api/v1/groups/{groupId}/leave","g":"Groups","d":"","a":"signed in","b":null,"q":[["newOwnerId",true,""]],"f":[]},{"m":"GET","p":"/api/v1/groups/{groupId}/members","g":"Groups","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/groups/{groupId}/members","g":"Groups","d":"","a":"signed in","b":null,"q":[["userId",false,""]],"f":[]},{"m":"DELETE","p":"/api/v1/groups/{groupId}/members/bulk","g":"Groups","d":"","a":"signed in","b":{},"q":[],"f":[]},{"m":"POST","p":"/api/v1/groups/{groupId}/members/bulk","g":"Groups","d":"---------------------------------------------------------------- members","a":"signed in","b":{},"q":[],"f":[]},{"m":"DELETE","p":"/api/v1/groups/{groupId}/members/{userId}","g":"Groups","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"PUT","p":"/api/v1/groups/{groupId}/name","g":"Groups","d":"---------------------------------------------------------------- details","a":"signed in","b":null,"q":[["name",false,""]],"f":[]},{"m":"POST","p":"/api/v1/groups/{groupId}/photo","g":"Groups","d":"","a":"signed in","b":null,"q":[],"f":["file"]},{"m":"POST","p":"/api/v1/groups/{groupId}/transfer-admin","g":"Groups","d":"","a":"signed in","b":null,"q":[["newAdminId",false,""]],"f":[]},{"m":"GET","p":"/health","g":"Health","d":"","a":"public","b":null,"q":[],"f":[]},{"m":"POST","p":"/internal/chats/direct","g":"Internal","d":"","a":"internal","b":{"userIdA":"string","emailA":"string","userIdB":"string","emailB":"string"},"q":[],"f":[]},{"m":"POST","p":"/internal/disappearing/sweep","g":"Internal","d":"","a":"internal","b":null,"q":[["aheadSeconds",true,"0"]],"f":[]},{"m":"POST","p":"/internal/migrate/conversations","g":"Internal","d":"","a":"internal","b":null,"q":[],"f":[]},{"m":"POST","p":"/internal/privacy/sweep","g":"Internal","d":"","a":"internal","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/media","g":"Media","d":"Public read for files returned by the upload endpoints (group photos and the like).","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/media/upload","g":"Media","d":"Stores a file and returns its public URL.","a":"signed in","b":null,"q":[["type",true,"images"]],"f":["file"]},{"m":"POST","p":"/api/v1/messages","g":"Messages","d":"Send text, or an already uploaded file by attachmentId (JSON).","a":"signed in","b":{"chatId":"{{chatId}}","content":"Hello from Postman"},"q":[],"f":[]},{"m":"GET","p":"/api/v1/messages/chat/{chatId}","g":"Messages","d":"","a":"signed in","b":null,"q":[["page",true,"0"],["size",true,"50"]],"f":[]},{"m":"GET","p":"/api/v1/messages/location/live/mine","g":"Messages","d":"The live locations you are still sharing, so the app can carry on sending your position after it was closed.","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/messages/read/{messageId}","g":"Messages","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/messages/settings","g":"Messages","d":"Message settings the client needs, such as how long a sent message can be edited and how long a live location can last.","a":"signed in","b":null,"q":[],"f":[]},{"m":"DELETE","p":"/api/v1/messages/{messageId}","g":"Messages","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"PUT","p":"/api/v1/messages/{messageId}","g":"Messages","d":"Edit your own message within the edit window.","a":"signed in","b":{"content":"Edited text"},"q":[],"f":[]},{"m":"POST","p":"/api/v1/messages/{messageId}/forward","g":"Messages","d":"Sends a copy of a message to one or more of your chats.","a":"signed in","b":{"chatIds":["{{chatId}}"]},"q":[],"f":[]},{"m":"DELETE","p":"/api/v1/messages/{messageId}/location","g":"Messages","d":"Stops sharing a live location now.","a":"signed in","b":null,"q":[],"f":[]},{"m":"PUT","p":"/api/v1/messages/{messageId}/location","g":"Messages","d":"Moves a live location to where you are now.","a":"signed in","b":{"latitude":1,"longitude":1,"accuracyMeters":1},"q":[],"f":[]},{"m":"DELETE","p":"/api/v1/messages/{messageId}/me","g":"Messages","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"DELETE","p":"/api/v1/messages/{messageId}/reaction","g":"Messages","d":"Remove your reaction from a message.","a":"signed in","b":null,"q":[],"f":[]},{"m":"PUT","p":"/api/v1/messages/{messageId}/reaction","g":"Messages","d":"React to a message with an emoji.","a":"signed in","b":{"emoji":"🔥"},"q":[],"f":[]},{"m":"POST","p":"/api/v1/messages/{messageId}/reply","g":"Messages","d":"","a":"signed in","b":{"chatId":"{{chatId}}","content":"Replying to you"},"q":[],"f":[]},{"m":"GET","p":"/api/v1/moderation/reports","g":"Moderation","d":"","a":"MODERATOR or ADMIN","b":null,"q":[["status",true,"OPEN"]],"f":[]},{"m":"POST","p":"/api/v1/moderation/reports/{id}","g":"Moderation","d":"","a":"MODERATOR or ADMIN","b":{"action":"string"},"q":[],"f":[]},{"m":"DELETE","p":"/api/v1/notifications","g":"Notifications","d":"Removes all of the person's notifications.","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/notifications","g":"Notifications","d":"The newest first.","a":"signed in","b":null,"q":[["limit",true,"50"]],"f":[]},{"m":"POST","p":"/api/v1/notifications/read-all","g":"Notifications","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/notifications/unread-count","g":"Notifications","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"DELETE","p":"/api/v1/notifications/{id}","g":"Notifications","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/notifications/{id}/read","g":"Notifications","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/privacy/export","g":"Privacy","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/reports","g":"Reports","d":"","a":"signed in","b":{"kind":"string","targetId":"{{targetId}}","reason":"Hello from Postman"},"q":[],"f":[]},{"m":"GET","p":"/api/v1/starred","g":"Starred","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"DELETE","p":"/api/v1/starred/{messageId}","g":"Starred","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"PUT","p":"/api/v1/starred/{messageId}","g":"Starred","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/status","g":"Status","d":"Post a text status.","a":"signed in","b":{"text":"Hello from Postman","backgroundColor":"string","durationHours":1},"q":[],"f":[]},{"m":"GET","p":"/api/v1/status/feed","g":"Status","d":"New statuses: what the people you follow have posted, grouped by person, unseen first.","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/status/mine","g":"Status","d":"Your own statuses that are still showing, with views, likes, reactions and comments.","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/status/mine/past","g":"Status","d":"Your past statuses: the ones that have disappeared, newest first, with everything people did on them.","a":"signed in","b":null,"q":[["page",true,"0"],["size",true,"20"]],"f":[]},{"m":"GET","p":"/api/v1/status/settings","g":"Status","d":"What the composer needs: the longest a status can stay and the length limits.","a":"signed in","b":null,"q":[],"f":[]},{"m":"PUT","p":"/api/v1/status/settings","g":"Status","d":"Administrators only: sets the longest video that can be posted.","a":"signed in","b":{"maxVideoSeconds":1},"q":[],"f":[]},{"m":"GET","p":"/api/v1/status/user/{userId}","g":"Status","d":"One person's statuses that are still showing.","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/status/user/{userId}/past","g":"Status","d":"One person's past statuses.","a":"signed in","b":null,"q":[["page",true,"0"],["size",true,"20"]],"f":[]},{"m":"DELETE","p":"/api/v1/status/{statusId}","g":"Status","d":"Owner only.","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/status/{statusId}","g":"Status","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/status/{statusId}/comments","g":"Status","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"POST","p":"/api/v1/status/{statusId}/comments","g":"Status","d":"","a":"signed in","b":{"content":"Hello from Postman"},"q":[],"f":[]},{"m":"DELETE","p":"/api/v1/status/{statusId}/comments/{commentId}","g":"Status","d":"The author of a comment or the owner of the status can delete it.","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/status/{statusId}/insights","g":"Status","d":"Owner only: who viewed, liked and reacted, reaction totals and the comments.","a":"signed in","b":null,"q":[],"f":[]},{"m":"DELETE","p":"/api/v1/status/{statusId}/like","g":"Status","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"PUT","p":"/api/v1/status/{statusId}/like","g":"Status","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"DELETE","p":"/api/v1/status/{statusId}/reaction","g":"Status","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"PUT","p":"/api/v1/status/{statusId}/reaction","g":"Status","d":"React with an emoji.","a":"signed in","b":{"emoji":"👍"},"q":[],"f":[]},{"m":"POST","p":"/api/v1/status/{statusId}/view","g":"Status","d":"Call when you open a status.","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/storage-settings","g":"Storage settings","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"DELETE","p":"/api/v1/storage-settings/attachments","g":"Storage settings","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"PUT","p":"/api/v1/storage-settings/attachments","g":"Storage settings","d":"","a":"signed in","b":{"mode":"string","root":"string","networkMountPath":"string","networkDirectory":"string","networkRequireMount":false},"q":[],"f":[]},{"m":"POST","p":"/api/v1/storage-settings/attachments/check","g":"Storage settings","d":"Tries the settings without saving them.","a":"signed in","b":{"mode":"string","root":"string","networkMountPath":"string","networkDirectory":"string","networkRequireMount":false},"q":[],"f":[]},{"m":"GET","p":"/api/v1/storage-settings/browse","g":"Storage settings","d":"The folders inside path.","a":"signed in","b":null,"q":[["path",true,""]],"f":[]},{"m":"POST","p":"/api/v1/storage-settings/folders","g":"Storage settings","d":"Makes a folder from the picker and returns it, ready to open.","a":"signed in","b":{"parent":"string","name":"Jane Wanjiru"},"q":[],"f":[]},{"m":"DELETE","p":"/api/v1/storage-settings/recordings","g":"Storage settings","d":"","a":"signed in","b":null,"q":[],"f":[]},{"m":"PUT","p":"/api/v1/storage-settings/recordings","g":"Storage settings","d":"","a":"signed in","b":{"subfolder":"string","minFreeMb":1},"q":[],"f":[]},{"m":"POST","p":"/api/v1/storage-settings/recordings/check","g":"Storage settings","d":"---------------------------------------------------------------- call recordings","a":"signed in","b":{"subfolder":"string","minFreeMb":1},"q":[],"f":[]},{"m":"GET","p":"/api/v1/users","g":"Users","d":"","a":"signed in","b":null,"q":[["page",true,"0"],["size",true,"50"],["includeSelf",true,"false"]],"f":[]},{"m":"GET","p":"/api/v1/users/me","g":"Users","d":"The caller's own profile, with the real user id (the JWT subject is the username).","a":"signed in","b":null,"q":[],"f":[]},{"m":"GET","p":"/api/v1/users/search","g":"Users","d":"","a":"signed in","b":null,"q":[["query",false,""],["includeSelf",true,"false"]],"f":[]},{"m":"GET","p":"/api/v1/users/{userId}","g":"Users","d":"","a":"signed in","b":null,"q":[],"f":[]}];

const REACT_MAX = 16;
const ago = d => d ? new Date(d).toLocaleString() : '';
async function forwardDialog(m) {
  const chats = await hub('GET', '/chats');
  const pick = h('select', {multiple: '', size: String(Math.min(8, Math.max(3, chats.length))), style: 'width:100%'},
    chats.map(c => h('option', {value: c.id}, c.chatType === 'GROUP' ? (c.groupName || 'Group') : nameOf(c.otherUser))));
  const ok = await dialog('Forward message', {text: 'Choose one or more chats. Hold Ctrl to pick several.', pre: (m.content || m.fileName || 'Attachment').slice(0, 200), ok: 'Forward', extra: pick});
  if (!ok) return;
  const ids = [...pick.selectedOptions].map(o => o.value);
  if (!ids.length) throw new Error('Pick at least one chat');
  await hub('POST', `/messages/${m.id}/forward`, {chatIds: ids});
  toast('Forwarded');
}
function renderMessage(m, c, reload) {
  const mine = m.senderId === store.user.id;
  const att = m.mediaUrl ? h('a', {href: m.mediaUrl, target: '_blank', rel: 'noopener'}, m.fileName || 'Attachment') : null;
  const text = m.deletedForEveryone ? 'This message was deleted' : (m.content || '');
  const big = !m.mediaUrl && !m.deletedForEveryone && emojiOnly(text);
  const rx = Object.entries(m.reactions || {}).filter(([, ids]) => ids && ids.length);
  const chips = rx.length ? h('div', {class: 'chips'}, rx.map(([e, ids]) => h('button', {class: 'chip' + (ids.includes(store.user.id) ? ' mine' : ''), type: 'button',
      onclick: async () => { await attempt(async () => { if (ids.includes(store.user.id)) await hub('DELETE', `/messages/${m.id}/reaction`); else await hub('PUT', `/messages/${m.id}/reaction`, {emoji: e}); await reload(); }); }}, e + (ids.length > 1 ? ' ' + ids.length : '')))) : null;
  const editable = mine && !m.deletedForEveryone && m.messageType !== 'MEDIA' && (!m.editableUntil || new Date(m.editableUntil) > new Date());
  const acts = m.deletedForEveryone ? null : h('div', {class: 'acts'},
    btn('React', async () => { const e = await pickEmoji('React with any emoji'); if (e) { await hub('PUT', `/messages/${m.id}/reaction`, {emoji: e}); await reload(); } }, 'alt'),
    btn('Reply', async () => { const t = await askOne('Reply', 'Your reply', {ok: 'Send'}); if (t) { await hub('POST', `/messages/${m.id}/reply`, {chatId: c.id, content: t}); await reload(); } }, 'alt'),
    editable ? btn('Edit', async () => { const t = await askOne('Edit message', 'Message', {ok: 'Save', value: m.content || ''}); if (t && t !== m.content) { await hub('PUT', `/messages/${m.id}`, {content: t}); await reload(); } }, 'alt') : null,
    btn('Forward', () => forwardDialog(m), 'alt'),
    btn('Copy', async () => { await navigator.clipboard.writeText(m.content || ''); toast('Copied'); }, 'alt'),
    btn('Pin', async () => { await hub('PUT', `/chats/${c.id}/pins/${m.id}`, {}); toast('Pinned'); }, 'alt'),
    btn('Star', async () => { await hub('PUT', `/starred/${m.id}`, {}); toast('Starred'); }, 'alt'),
    btn('Delete for me', async () => { await hub('DELETE', `/messages/${m.id}/me`); await reload(); }, 'alt'),
    mine ? btn('Delete for everyone', async () => { await hub('DELETE', `/messages/${m.id}`); await reload(); }, 'red') : null);
  return h('div', {class: 'msg' + (mine ? ' me' : '')},
    mine ? null : h('div', {class: 'who'}, avatarEl({name: m.senderName, senderProfilePic: m.senderProfilePic}, 18), ' ', m.senderName || m.senderUsername || 'Someone'),
    m.replyPreview ? h('div', {class: 'reply'}, typeof m.replyPreview === 'string' ? m.replyPreview : (m.replyPreview.content || m.replyPreview.text || '')) : null,
    h('div', {class: 'bubble' + (mine ? ' me' : '') + (big ? ' big' : '')}, att, att ? ' ' : null, text),
    h('div', {class: 'tags'}, [m.forwarded ? 'Forwarded' : '', m.editedAt ? 'Edited' : '', ago(m.createdAt)].filter(Boolean).join('  |  ')),
    chips, acts);
}
let LK = null;
const loadLiveKit = () => LK ||= new Promise((ok, no) => {
  const s = h('script', {src: 'https://cdn.jsdelivr.net/npm/livekit-client@2/dist/livekit-client.umd.min.js'});
  s.onload = () => ok(window.LivekitClient);
  s.onerror = () => { LK = null; no(new Error('Could not load the LiveKit client. Calls need an internet connection for this script.')); };
  document.head.append(s);
});
async function joinCall(grant, box) {
  const lk = await loadLiveKit();
  const room = new lk.Room();
  const videos = h('div', {class: 'videos'});
  let mic = true, cam = true, screen = false;
  const draw = () => {
    videos.replaceChildren();
    for (const p of [room.localParticipant, ...room.remoteParticipants.values()])
      for (const pub of p.trackPublications.values())
        if (pub.track && pub.track.kind === 'video' && !pub.isMuted) { const v = pub.track.attach(); v.muted = true; videos.append(v); }
  };
  for (const e of ['TrackSubscribed', 'TrackUnsubscribed', 'LocalTrackPublished', 'LocalTrackUnpublished', 'TrackMuted', 'TrackUnmuted', 'ParticipantDisconnected']) room.on(lk.RoomEvent[e], draw);
  room.on(lk.RoomEvent.TrackSubscribed, t => { if (t.kind === 'audio') videos.after(t.attach()); });
  const leave = () => { room.disconnect(); box.replaceChildren(); };
  cleanup = () => room.disconnect();
  box.replaceChildren(h('div', {class: 'card'}, h('h3', {}, 'Call: ' + grant.room), videos, h('div', {class: 'row'},
    btn('Mic', async () => { mic = !mic; await room.localParticipant.setMicrophoneEnabled(mic); }, 'alt'),
    btn('Camera', async () => { cam = !cam; await room.localParticipant.setCameraEnabled(cam); }, 'alt'),
    btn('Share screen', async () => { screen = !screen; await room.localParticipant.setScreenShareEnabled(screen); }, 'alt'),
    btn('Leave', leave, 'red'))));
  await room.connect(grant.url, grant.token);
  try { await room.localParticipant.enableCameraAndMicrophone(); } catch (e) { toast('Joined without camera or microphone: ' + e.message); }
}
/* Chats, groups, statuses and calls on the new messenger API. */
const M = '/api/v1';
const hub = (method, path, body) => api('messenger', method, M + path, body);
async function upload(path, fields) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(fields)) if (v != null && v !== '') fd.append(k, v);
  await freshToken();
  const full = url('messenger', M + path);
  const r = await fetch(full, {method: 'POST', body: fd, headers: {Authorization: 'Bearer ' + store.token}});
  const data = await r.json().catch(() => null);
  logCall('POST', full, r.status, null, data);
  if (!r.ok) throw new Error((data && data.message) || `Request failed (${r.status})`);
  return data;
}
const nameOf = p => !p ? 'Someone' : (p.displayName || `${p.firstName || ''} ${p.lastName || ''}`.trim() || p.username || 'Someone');
function stopView() { if (cleanup) { cleanup(); cleanup = null; } }
function hubSocket(queues, onEvent) {
  let ws, closed = false;
  (async () => {
    const token = await freshToken();
    if (closed) return;
    ws = new WebSocket(url('messenger', '/ws-messenger').replace(/^http/, 'ws'), ['v12.stomp']);
    const frame = (c, hs) => ws.send(c + '\n' + Object.entries(hs).map(([k, v]) => `${k}:${v}\n`).join('') + '\n\0');
    ws.onopen = () => frame('CONNECT', {'accept-version': '1.2', host: 'brightforth', 'heart-beat': '0,0', Authorization: 'Bearer ' + token});
    ws.onmessage = e => {
      for (const raw of String(e.data).split('\0')) {
        const f = raw.replace(/^[\r\n]+/, '');
        if (f.startsWith('CONNECTED')) queues.forEach((q, i) => frame('SUBSCRIBE', {id: 's' + i, destination: '/user/queue/' + q}));
        else if (f.startsWith('MESSAGE')) { try { onEvent(JSON.parse(f.slice(f.indexOf('\n\n') + 2))); } catch {} }
      }
    };
  })();
  return () => { closed = true; if (ws) ws.close(); };
}
async function hubCall(joined, box) {
  if (!joined.token) throw new Error(joined.reason === 'BUSY' ? 'They are on another call' : 'No call token came back');
  await joinCall({url: joined.url, token: joined.token, room: joined.call.type}, box);
  const id = joined.call.id, end = cleanup;
  cleanup = () => { end(); hub('POST', `/calls/${id}/leave`, {}).catch(() => {}); };
}
async function openHubChat(c, box) {
  stopView();
  const msgs = h('div', {class: 'chat'}), call = h('div', {});
  const load = async () => {
    const rows = await hub('GET', `/messages/chat/${c.id}?page=0&size=50`);
    rows.sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    msgs.replaceChildren(...rows.map(m => renderMessage(m, c, load)));
    msgs.scrollTop = msgs.scrollHeight;
  };
  const close = hubSocket(['messages', 'reactions'], () => load().catch(() => {}));
  cleanup = close;
  const f = form('New message', [{name: 'content', label: 'Message'}, {name: 'file', label: 'File (optional)', type: 'file'}], 'Send', async v => {
    const file = f.querySelector('input[type=file]').files[0];
    if (file) {
      const up = await upload('/attachments', {chatId: c.id, file});
      await hub('POST', '/messages', {chatId: c.id, attachmentId: up.attachmentId, content: v.content || null});
    } else if (v.content.trim()) await hub('POST', '/messages', {chatId: c.id, content: v.content});
    f.reset(); await load();
  });
    withEmoji(f, 'content');
  const start = type => async () => {
    const r = await hub('POST', '/calls', {chatId: c.id, type});
    await hubCall(r, call);
    const endCall = cleanup; cleanup = () => { close(); endCall(); };
  };
  box.replaceChildren(h('div', {class: 'card'}, h('h3', {}, c.chatType === 'GROUP' ? (c.groupName || 'Group') : nameOf(c.otherUser)), msgs,
    h('div', {class: 'row'}, btn('Voice call', start('AUDIO'), 'alt'), btn('Video call', start('VIDEO'), 'alt'))), call, f);
  await load();
}
/* The messenger as the app has it: a list of chats beside the open conversation, groups with their members and invite link, statuses and calls. */
const msgPath = u => !u ? '' : /^(https?:|blob:|data:)/.test(u) ? u : url('messenger', u);
const BLOBS = new Map();
/** Attachments need the sign-in, so they are fetched with it and shown from memory. */
async function blobSrc(u) {
  const full = msgPath(u);
  if (!BLOBS.has(full)) {
    BLOBS.set(full, (async () => {
      await freshToken();
      const r = await fetch(full, {headers: {Authorization: 'Bearer ' + store.token}});
      if (!r.ok) throw new Error('Could not load the file');
      return URL.createObjectURL(await r.blob());
    })());
  }
  return BLOBS.get(full);
}
const chatTitle = c => c.chatType === 'GROUP' ? (c.groupName || 'Group') : nameOf(c.otherUser);
const chatFace = (c, size = 44) => c.chatType === 'GROUP'
  ? avatarEl({name: c.groupName || 'Group', avatarUrl: c.groupPhotoUrl && !c.groupPhotoUrl.startsWith('/api/v1/groups') ? c.groupPhotoUrl : null}, size)
  : avatarEl({name: nameOf(c.otherUser), profilePictureUrl: c.otherUser?.profilePictureUrl}, size);
const clock = t => t ? new Date(t).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}) : '';
const dayLabel = t => {
  const d = new Date(t), now = new Date();
  const same = (a, b) => a.toDateString() === b.toDateString();
  if (same(d, now)) return 'Today';
  const y = new Date(now); y.setDate(now.getDate() - 1);
  return same(d, y) ? 'Yesterday' : d.toLocaleDateString([], {weekday: 'long', day: 'numeric', month: 'long'});
};
const listTime = t => {
  if (!t) return '';
  const d = new Date(t);
  return d.toDateString() === new Date().toDateString() ? clock(t) : d.toLocaleDateString([], {day: 'numeric', month: 'short'});
};
const previewOf = m => !m ? '' : m.isDeletedForEveryone || m.deletedForEveryone ? 'This message was deleted'
  : m.content ? m.content : m.messageType === 'CALL' ? 'Call' : m.mimeType?.startsWith('image/') ? 'Photo' : m.mimeType?.startsWith('video/') ? 'Video' : m.mimeType?.startsWith('audio/') ? 'Voice message' : m.mediaUrl ? (m.fileName || 'Attachment') : '';

/** Finds a person to talk to and returns them, or null. */
function choosePerson(title, {exclude = []} = {}) {
  return new Promise(resolve => {
    const ctl = openSheet(title, {wide: false, onClose: () => resolve(done)});
    let done = null;
    const out = h('div', {class: 'rows'});
    const find = async v => {
      const q = v.trim();
      if (q.length < 2) { out.replaceChildren(h('div', {class: 'muted'}, 'Type at least two letters.')); return; }
      let rows = [];
      try { rows = await hub('GET', '/users/search?query=' + encodeURIComponent(q)); } catch (e) { toast(e.message); }
      rows = rows.filter(p => p.id !== store.user.id && !exclude.includes(p.id));
      out.replaceChildren(...(rows.length ? rows.map(p => item({avatar: {name: nameOf(p), profilePictureUrl: p.profilePictureUrl}, title: nameOf(p), sub: p.username ? '@' + p.username : '',
        onclick: () => { done = p; ctl.close(); }})) : [empty('Nobody found.')]));
    };
    ctl.body.append(searchBox('Name or username', find), out);
    ctl.body.querySelector('input').focus();
  });
}

async function openNewGroup() {
  const v = await dialog('New group', {ok: 'Create', fields: [{name: 'name', label: 'Group name'}, {name: 'description', label: 'Description (optional)'}]});
  if (!v || !v.name.trim()) return null;
  const q = new URLSearchParams({name: v.name.trim()});
  if (v.description.trim()) q.set('description', v.description.trim());
  return hub('POST', '/groups?' + q, {});
}

/** A group: its members, name, description, invite link and leaving it. */
async function openGroupInfo(c, onChange) {
  const ctl = openSheet('Group info', {wide: false, onClose: onChange});
  const draw = async () => {
    const g = await hub('GET', `/groups/${c.groupId}`);
    const me = store.user.id, admin = g.adminId === me, mod = admin || (g.moderators || []).includes(me);
    let invite = null;
    if (mod) { try { invite = await hub('GET', `/groups/${c.groupId}/invite`); } catch {} }
    const act = (text, fn, cls = 'alt') => btn(text, async () => { await fn(); await draw(); }, cls + ' tiny');
    put(ctl.body,
      h('div', {class: 'ginfo'}, avatarEl({name: g.name, avatarUrl: g.groupPhotoUrl && !g.groupPhotoUrl.startsWith('/api/v1/groups') ? g.groupPhotoUrl : null}, 84),
        h('h3', {}, g.name), h('div', {class: 'muted'}, `${(g.members || []).length} members`), g.description ? h('p', {class: 'text'}, g.description) : null),
      mod ? h('div', {class: 'row center'},
        act('Rename', async () => { const t = await askOne('Rename group', 'Name', {value: g.name, ok: 'Save'}); if (t) await hub('PUT', `/groups/${c.groupId}/name?name=${encodeURIComponent(t)}`, {}); }),
        act('Description', async () => { const t = await askOne('Group description', 'Description', {value: g.description || '', ok: 'Save'}); if (t != null) await hub('PUT', `/groups/${c.groupId}/description?description=${encodeURIComponent(t)}`, {}); }),
        act('Photo', async () => { const f = await pickFile('image/*'); if (f) await upload(`/groups/${c.groupId}/photo`, {file: f}); })) : null,
      h('h3', {class: 'sub'}, 'Members'),
      mod ? h('div', {class: 'row'}, act('Add people', async () => {
        const p = await choosePerson('Add to group', {exclude: (g.members || []).map(m => m.id)});
        if (p) await hub('POST', `/groups/${c.groupId}/members?userId=${encodeURIComponent(p.id)}`, {});
      }, '')) : null,
      h('div', {class: 'rows'}, (g.members || []).map(m => item({avatar: {name: m.displayName || m.username, profilePictureUrl: m.profilePictureUrl}, title: (m.displayName || m.username || 'Member') + (m.id === me ? ' (you)' : ''),
        badges: [m.id === g.adminId ? badge('Admin', 'role') : (g.moderators || []).includes(m.id) ? badge('Moderator', 'role') : null],
        sub: m.username ? '@' + m.username : '',
        trailing: mod && m.id !== me ? menu('Manage', [
          admin ? {text: 'Make admin', fn: async () => { if (await sure('Make admin', `Hand the group to ${m.displayName || m.username}? You stay a member.`, 'Transfer')) { await hub('POST', `/groups/${c.groupId}/transfer-admin?newAdminId=${encodeURIComponent(m.id)}`, {}); await draw(); } }} : null,
          admin ? ((g.moderators || []).includes(m.id) ? {text: 'Remove as moderator', fn: async () => { await hub('DELETE', `/groups/${c.groupId}/admins/${m.id}`); await draw(); }}
            : {text: 'Make moderator', fn: async () => { await hub('POST', `/groups/${c.groupId}/admins?userId=${encodeURIComponent(m.id)}`, {}); await draw(); }}) : null,
          {text: 'Remove from group', danger: true, fn: async () => { await hub('DELETE', `/groups/${c.groupId}/members/${m.id}`); await draw(); }}].filter(Boolean)) : null,
        onclick: () => attempt(() => openProfile(m.id))}))),
      mod ? h('div', {class: 'card'}, h('h3', {}, 'Invite link'),
        invite && invite.code ? [h('p', {class: 'muted text'}, invite.link || invite.code),
          h('div', {class: 'row'}, act('Copy', async () => { await navigator.clipboard.writeText(invite.link || invite.code); toast('Copied'); }, ''), act('Revoke', async () => { await hub('DELETE', `/groups/${c.groupId}/invite`); }, 'red'))]
          : h('div', {class: 'row'}, act('Create invite link', async () => { await hub('POST', `/groups/${c.groupId}/invite`, {}); }, ''))) : null,
      h('div', {class: 'row'}, btn('Leave group', async () => {
        if (!await sure('Leave group', admin ? 'You are the admin. Hand the group to someone first, or it will pick a new admin for you.' : 'You will stop getting messages from this group.', 'Leave')) return;
        await hub('POST', `/groups/${c.groupId}/leave`, {}); ctl.close(); toast('You left the group');
      }, 'red')));
  };
  try { await draw(); } catch (e) { ctl.close(); throw e; }
}

/** One message: the bubble, what it replies to, its picture or file, reactions, and a menu. */
function messageBubble(m, c, ctx, grouped) {
  const me = store.user.id, mine = m.senderId === me;
  const gone = m.deletedForEveryone || m.isDeletedForEveryone;
  const body = h('div', {class: 'mbody'});
  if (gone) body.append(h('span', {class: 'muted'}, 'This message was deleted'));
  else {
    if (m.replyPreview) body.append(h('div', {class: 'mreply'}, h('b', {}, m.replyPreview.senderName || ''), h('div', {}, typeof m.replyPreview === 'string' ? m.replyPreview : (m.replyPreview.content || previewOf(m.replyPreview)))));
    if (m.mediaUrl) {
      const mt = m.mimeType || '';
      const slot = h('div', {class: 'mmedia'}, h('span', {class: 'muted'}, m.fileName || 'Attachment'));
      blobSrc(m.mediaUrl).then(src => {
        if (mt.startsWith('image/')) slot.replaceChildren(h('img', {src, alt: m.fileName || '', onclick: () => window.open(src, '_blank', 'noopener')}));
        else if (mt.startsWith('video/')) slot.replaceChildren(h('video', {src, controls: true, preload: 'metadata'}));
        else if (mt.startsWith('audio/')) slot.replaceChildren(h('audio', {src, controls: true}));
        else slot.replaceChildren(h('a', {class: 'mfile', href: src, download: m.fileName || 'file'}, m.fileName || 'Attachment', m.fileSize ? h('span', {class: 'muted'}, ' ' + Math.max(1, Math.round(m.fileSize / 1024)) + ' KB') : null));
      }).catch(() => slot.replaceChildren(h('span', {class: 'muted'}, 'Could not load ' + (m.fileName || 'the file'))));
      body.append(slot);
    }
    if (m.location) body.append(h('a', {href: `https://www.openstreetmap.org/?mlat=${m.location.latitude}&mlon=${m.location.longitude}`, target: '_blank', rel: 'noopener'}, 'Shared location'));
    if (m.messageType === 'CALL' && !m.content) body.append(h('span', {}, m.call?.type === 'VIDEO' ? 'Video call' : 'Voice call'));
    if (m.content) {
      const big = !m.mediaUrl && emojiOnly(m.content);
      body.append(h('div', {class: 'text' + (big ? ' big' : '')}, m.content));
    }
  }
  const rx = Object.entries(m.reactions || {}).filter(([, ids]) => ids && ids.length);
  const editable = mine && !gone && m.messageType !== 'MEDIA' && !m.mediaUrl && (!m.editableUntil || new Date(m.editableUntil) > new Date());
  const reaction = async e => { await hub('PUT', `/messages/${m.id}/reaction`, {emoji: e}); await ctx.reload(); };
  const items = gone ? [{text: 'Delete for me', fn: async () => { await hub('DELETE', `/messages/${m.id}/me`); await ctx.reload(); }}] : [
    {text: 'React', fn: async () => { const e = await pickEmoji('React with any emoji'); if (e) await reaction(e); }},
    {text: 'Reply', fn: async () => ctx.reply(m)},
    editable ? {text: 'Edit', fn: async () => { const t = await askOne('Edit message', 'Message', {ok: 'Save', value: m.content || ''}); if (t && t !== m.content) { await hub('PUT', `/messages/${m.id}`, {content: t}); await ctx.reload(); } }} : null,
    {text: 'Forward', fn: () => forwardDialog(m)},
    m.content ? {text: 'Copy', fn: async () => { await navigator.clipboard.writeText(m.content); toast('Copied'); }} : null,
    '-',
    {text: 'Pin', fn: async () => { await hub('PUT', `/chats/${c.id}/pins/${m.id}`, {}); toast('Pinned'); }},
    {text: 'Star', fn: async () => { await hub('PUT', `/starred/${m.id}`, {}); toast('Starred'); }},
    '-',
    {text: 'Delete for me', fn: async () => { await hub('DELETE', `/messages/${m.id}/me`); await ctx.reload(); }},
    mine ? {text: 'Delete for everyone', danger: true, fn: async () => { await hub('DELETE', `/messages/${m.id}`); await ctx.reload(); }} : null].filter(Boolean);
  const readBy = (m.readBy || []).filter(x => x !== m.senderId).length;
  return h('div', {class: 'mrow' + (mine ? ' me' : '') + (grouped ? ' same' : '')},
    mine || c.chatType !== 'GROUP' ? null : h('div', {class: 'mface'}, grouped ? null : avatarEl({name: m.senderName, senderProfilePic: m.senderProfilePic}, 30)),
    h('div', {class: 'mcol'},
      !mine && c.chatType === 'GROUP' && !grouped ? h('div', {class: 'mname'}, m.senderName || m.senderUsername || 'Someone') : null,
      h('div', {class: 'mbubble' + (mine ? ' me' : '')}, m.forwarded ? h('div', {class: 'muted'}, 'Forwarded') : null, body,
        h('div', {class: 'mmeta'}, (m.editedAt ? 'Edited  ' : '') + clock(m.createdAt) + (mine && !gone ? (readBy || m.status === 'READ' ? '  Read' : m.status === 'DELIVERED' ? '  Delivered' : '  Sent') : '')),
        h('div', {class: 'mmenu'}, menu('...', items, 'alt tiny'))),
      rx.length ? h('div', {class: 'chips'}, rx.map(([e, ids]) => h('button', {class: 'chip' + (ids.includes(me) ? ' mine' : ''), type: 'button',
        onclick: () => attempt(async () => { if (ids.includes(me)) { await hub('DELETE', `/messages/${m.id}/reaction`); await ctx.reload(); } else await reaction(e); })}, e + ' ' + ids.length))) : null));
}

/** The open conversation: header with calls and a menu, the messages, and the box to write in. */
function conversationView(c, {onList, onClose, call}) {
  const root = h('div', {class: 'mconv'});
  const msgs = h('div', {class: 'mmsgs'});
  const state = {replyTo: null, file: null, rows: []};
  const sub = h('div', {class: 'muted'}, c.chatType === 'GROUP' ? `${c.memberCount || ''} members` : (c.isOnline || c.online ? 'Online' : c.lastSeen ? 'Last seen ' + new Date(c.lastSeen).toLocaleString() : ''));
  const ctx = {reload: () => load(), reply: m => { state.replyTo = m; drawReply(); input.focus(); }};
  async function load() {
    const rows = await hub('GET', `/messages/chat/${c.id}?page=0&size=60`);
    rows.sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    state.rows = rows;
    const out = [];
    let lastDay = '', lastSender = '';
    for (const m of rows) {
      const day = new Date(m.createdAt).toDateString();
      if (day !== lastDay) { out.push(h('div', {class: 'mday'}, h('span', {}, dayLabel(m.createdAt)))); lastDay = day; lastSender = ''; }
      out.push(messageBubble(m, c, ctx, lastSender === m.senderId));
      lastSender = m.senderId;
    }
    const atEnd = msgs.scrollHeight - msgs.scrollTop - msgs.clientHeight < 120 || !msgs.childElementCount;
    put(msgs, out.length ? out : h('div', {class: 'muted center'}, 'No messages yet. Say hello.'));
    if (atEnd) msgs.scrollTop = msgs.scrollHeight;
  }
  const input = h('textarea', {rows: 1, placeholder: 'Write a message', onkeydown: ev => { if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); attempt(send); } }});
  const replyBar = h('div', {class: 'mreplybar'}), fileBar = h('div', {class: 'mreplybar'});
  function drawReply() {
    put(replyBar, state.replyTo ? [h('div', {}, h('b', {}, 'Replying to ' + (state.replyTo.senderId === store.user.id ? 'yourself' : state.replyTo.senderName || 'message')), h('div', {class: 'muted'}, previewOf(state.replyTo).slice(0, 120))),
      h('button', {class: 'link', type: 'button', onclick: () => { state.replyTo = null; drawReply(); }}, 'Cancel')] : null);
    put(fileBar, state.file ? [h('div', {}, h('b', {}, state.file.name), h('span', {class: 'muted'}, ' ' + Math.max(1, Math.round(state.file.size / 1024)) + ' KB')),
      h('button', {class: 'link', type: 'button', onclick: () => { state.file = null; drawReply(); }}, 'Remove')] : null);
    replyBar.hidden = !state.replyTo; fileBar.hidden = !state.file;
  }
  async function send() {
    const text = input.value.trim();
    if (!text && !state.file) return;
    if (state.file) {
      const up = await upload('/attachments', {chatId: c.id, file: state.file});
      await hub('POST', '/messages', {chatId: c.id, attachmentId: up.attachmentId, content: text || null});
    } else if (state.replyTo) await hub('POST', `/messages/${state.replyTo.id}/reply`, {chatId: c.id, content: text});
    else await hub('POST', '/messages', {chatId: c.id, content: text});
    input.value = ''; state.file = null; state.replyTo = null; drawReply();
    await load(); onList();
  }
  const attach = h('button', {class: 'btn alt tiny', type: 'button', onclick: () => attempt(async () => { const f = await pickFile(''); if (f) { state.file = f; drawReply(); } })}, 'Attach');
  const emoji = emojiButton(input); emoji.classList.add('tiny');
  const start = type => () => call(type);
  const more = menu('More', [
    c.chatType === 'GROUP' ? {text: 'Group info', fn: () => openGroupInfo(c, onList)} : {text: 'View profile', fn: () => openProfile(c.otherUser?.id)},
    {text: 'Pinned messages', fn: async () => {
      const rows = await hub('GET', `/chats/${c.id}/pins`);
      await dialog('Pinned messages', {ok: 'Close', cancel: null, extra: h('div', {class: 'rows'}, rows.length ? rows.map(m => item({title: m.senderName || 'Message', sub: previewOf(m),
        trailing: btn('Unpin', async () => { await hub('DELETE', `/chats/${c.id}/pins/${m.id}`); toast('Unpinned'); }, 'alt tiny')})) : [empty('Nothing pinned.')])});
    }},
    {text: 'Search in chat', fn: async () => {
      const t = await askOne('Search in chat', 'Words to find', {ok: 'Search'});
      if (!t) return;
      const rows = await hub('GET', `/chats/${c.id}/search?query=${encodeURIComponent(t)}`);
      await dialog('Results', {ok: 'Close', cancel: null, extra: h('div', {class: 'rows'}, rows.length ? rows.map(m => item({title: (m.senderName || '') + '  ' + stamp(m.createdAt), sub: previewOf(m)})) : [empty('Nothing found.')])});
    }},
    '-',
    {text: 'Mute notifications', fn: async () => { await hub('PUT', `/chats/${c.id}/mute`, {muted: true}); toast('Muted'); }},
    {text: 'Unmute', fn: async () => { await hub('PUT', `/chats/${c.id}/mute`, {muted: false}); toast('Unmuted'); }},
    {text: 'Disappearing messages', fn: async () => {
      const v = await dialog('Disappearing messages', {ok: 'Save', fields: [{name: 'after', label: 'Delete messages after', options: ['Off', '24 hours', '7 days', '90 days']}]});
      if (!v) return;
      await hub('PUT', `/chats/${c.id}/disappearing`, {seconds: {'Off': 0, '24 hours': 86400, '7 days': 604800, '90 days': 7776000}[v.after]});
      toast('Saved');
    }},
    {text: 'Mark as unread', fn: async () => { await hub('POST', `/chats/${c.id}/unread`, {}); onList(); toast('Marked as unread'); }},
    c.chatType !== 'GROUP' && c.otherUser?.id ? {text: 'Block', danger: true, fn: async () => { if (await sure('Block ' + nameOf(c.otherUser), 'They cannot message or call you.', 'Block')) { await hub('PUT', `/blocks/${c.otherUser.id}`, {}); toast('Blocked'); } }} : null,
    {text: 'Delete chat', danger: true, fn: async () => { if (await sure('Delete chat', 'The conversation is removed for you only.', 'Delete')) { await hub('DELETE', `/chats/${c.id}`); onClose(); } }},
  ].filter(Boolean), 'alt tiny');
  put(root,
    h('div', {class: 'mhead'}, h('button', {class: 'plink', type: 'button', onclick: () => attempt(() => c.chatType === 'GROUP' ? openGroupInfo(c, onList) : openProfile(c.otherUser?.id))}, chatFace(c, 40)),
      h('div', {class: 'grow'}, h('b', {}, chatTitle(c)), sub), btn('Voice', start('AUDIO'), 'alt tiny'), btn('Video', start('VIDEO'), 'alt tiny'), more),
    msgs, replyBar, fileBar, h('div', {class: 'mcompose'}, attach, emoji, input, btn('Send', send, 'tiny')));
  drawReply();
  hub('POST', `/chats/${c.id}/read`, {}).catch(() => {});
  return {root, load};
}

/** Chats: the list on the left, the conversation on the right. */
async function messengerChats() {
  stopView();
  const st = {chats: [], current: null, q: ''};
  const root = h('div', {class: 'mpane'});
  const list = h('div', {class: 'mlist'});
  const main = h('div', {class: 'mmain'});
  const callBox = h('div', {});
  let view = null;
  const idle = () => put(main, h('div', {class: 'mempty'}, h('h3', {}, 'Your messages'), h('p', {class: 'muted'}, 'Pick a chat, or start a new one.')));
  const drawList = () => {
    const q = st.q.trim().toLowerCase();
    const rows = st.chats.filter(c => !q || chatTitle(c).toLowerCase().includes(q) || previewOf(c.lastMessage).toLowerCase().includes(q));
    put(list, rows.length ? rows.map(c => h('button', {class: 'mchat' + (st.current === c.id ? ' on' : ''), type: 'button', onclick: () => attempt(() => open(c))},
      h('span', {class: 'mfaceWrap'}, chatFace(c, 46), c.isOnline || c.online ? h('i', {class: 'online'}) : null),
      h('span', {class: 'grow'}, h('b', {}, chatTitle(c)), h('span', {class: 'mprev'}, (c.lastMessage && c.chatType === 'GROUP' && c.lastMessage.senderId !== store.user.id && c.lastMessage.senderName ? c.lastMessage.senderName.split(' ')[0] + ': ' : c.lastMessage?.senderId === store.user.id ? 'You: ' : '') + previewOf(c.lastMessage))),
      h('span', {class: 'mend'}, h('span', {class: 'muted'}, listTime(c.lastMessageAt || c.lastMessage?.createdAt)), c.unreadCount > 0 || c.markedUnread ? h('span', {class: 'unread'}, c.unreadCount > 0 ? String(c.unreadCount) : '') : null)))
      : h('div', {class: 'muted pad'}, q ? 'No chat matches.' : 'No chats yet. Start one with New.'));
  };
  async function loadList() {
    const rows = await hub('GET', '/chats');
    rows.sort((a, b) => String(b.lastMessageAt || '').localeCompare(String(a.lastMessageAt || '')));
    st.chats = rows; drawList();
  }
  async function open(c) {
    stopView();
    st.current = c.id; drawList();
    const close = hubSocket(['messages', 'reactions'], () => { if (view) view.load().catch(() => {}); loadList().catch(() => {}); });
    cleanup = close;
    const startCall = async type => {
      const r = await hub('POST', '/calls', {chatId: c.id, type});
      await hubCall(r, callBox);
      const end = cleanup; cleanup = () => { close(); end(); };
    };
    view = conversationView(c, {onList: () => loadList().catch(() => {}), onClose: () => { st.current = null; idle(); loadList(); }, call: type => attempt(() => startCall(type))});
    put(main, view.root, callBox);
    await view.load();
    loadList().catch(() => {});
  }
  const newMenu = menu('New', [
    {text: 'New chat', fn: async () => { const p = await choosePerson('Start a chat'); if (!p) return; const c = await hub('POST', '/chats/private', {otherUserId: p.id}); await loadList(); await open({...c, otherUser: p}); }},
    {text: 'New group', fn: async () => { const g = await openNewGroup(); if (!g) return; await loadList(); const c = st.chats.find(x => x.groupId === g.id || x.id === g.chatId); if (c) await open(c); toast('Group created. Add people from Group info.'); }},
    {text: 'Join with an invite code', fn: async () => { const t = await askOne('Join a group', 'Invite code or link', {ok: 'Join'}); if (!t) return; await hub('POST', `/group-invites/${encodeURIComponent(t.split('/').filter(Boolean).pop())}/join`, {}); await loadList(); toast('Joined'); }},
  ], '');
  const side = h('div', {class: 'mside'}, h('div', {class: 'mtop'}, h('h3', {}, 'Chats'), newMenu), searchBox('Search chats', v => { st.q = v; drawList(); }), list);
  root.append(side, main);
  idle();
  await loadList();
  return [root];
}

/** Statuses: people with something new, your own, and the box to post one. */
async function messengerStatuses() {
  stopView();
  const [mine, feed] = await Promise.all([hub('GET', '/status/mine'), hub('GET', '/status/feed')]);
  const COLORS = ['#1C2B4A', '#6A4C93', '#1C7C9C', '#2F6B4A', '#B5502F', '#B4506F', '#A9822B', '#3B5568'];
  const face = s => {
    if (s.mediaUrl && /^image\//.test(s.mimeType || '')) { const img = h('img', {alt: ''}); blobSrc(s.mediaUrl).then(x => { img.src = x; }); return h('div', {class: 'sface media'}, img); }
    if (s.mediaUrl && /^video\//.test(s.mimeType || '')) { const v = h('video', {controls: true}); blobSrc(s.mediaUrl).then(x => { v.src = x; }); return h('div', {class: 'sface media'}, v); }
    if (s.mediaUrl) return h('div', {class: 'sface media'}, h('a', {href: '#', onclick: async ev => { ev.preventDefault(); window.open(await blobSrc(s.mediaUrl), '_blank', 'noopener'); }}, s.fileName || 'Open file'));
    return h('div', {class: 'sface', style: `background:${s.backgroundColor || '#1C2B4A'}`}, h('div', {}, s.text || ''));
  };
  const comments = async s => {
    const ctl = openSheet('Comments', {wide: false});
    const box = h('div', {class: 'rows'});
    const input = h('input', {placeholder: 'Write a comment'});
    const draw = async () => {
      const rows = await hub('GET', `/status/${s.id}/comments`);
      put(box, rows.length ? rows.map(x => item({avatar: {name: nameOf(x.author), profilePictureUrl: x.author?.profilePictureUrl}, title: nameOf(x.author), sub: x.content,
        trailing: x.canDelete ? btn('Delete', async () => { await hub('DELETE', `/status/${s.id}/comments/${x.id}`); await draw(); }, 'alt tiny') : null})) : [empty('No comments yet.')]);
    };
    ctl.body.append(box, h('div', {class: 'row'}, input, btn('Send', async () => { if (!input.value.trim()) return; await hub('POST', `/status/${s.id}/comments`, {content: input.value.trim()}); input.value = ''; await draw(); })));
    await draw();
  };
  const card = (s, owner) => {
    if (!s.mine && !s.viewedByMe) hub('POST', `/status/${s.id}/view`, {}).catch(() => {});
    return h('div', {class: 'card scard'},
      h('div', {class: 'pwho'}, avatarEl({name: nameOf(owner), profilePictureUrl: owner?.profilePictureUrl}, 40), h('div', {}, h('b', {}, s.mine ? 'My status' : nameOf(owner)), h('div', {class: 'muted'}, [timeAgo(s.createdAt), s.remainingSeconds ? `${Math.max(1, Math.round(s.remainingSeconds / 3600))} h left` : ''].filter(Boolean).join(', ')))),
      face(s), s.caption ? h('p', {class: 'text'}, s.caption) : null,
      h('div', {class: 'muted'}, `${s.views ?? s.stats?.views ?? 0} views, ${s.likes ?? s.stats?.likes ?? 0} likes, ${s.comments ?? s.stats?.comments ?? 0} comments`),
      h('div', {class: 'row'},
        s.mine ? null : btn(s.likedByMe ? 'Liked' : 'Like', async () => { await hub(s.likedByMe ? 'DELETE' : 'PUT', `/status/${s.id}/like`, {}); refresh(); }, s.likedByMe ? '' : 'alt'),
        s.mine ? null : btn('React', async () => { const e = await pickEmoji('React to this status'); if (e) { await hub('PUT', `/status/${s.id}/reaction`, {emoji: e}); toast('Sent'); } }, 'alt'),
        btn('Comments', () => comments(s), 'alt'),
        s.mine ? btn('Delete', async () => { if (await sure('Delete status', 'It disappears for everyone.', 'Delete')) { await hub('DELETE', `/status/${s.id}`); refresh(); } }, 'red') : null));
  };
  const composer = async () => {
    const ctl = openSheet('New status', {wide: false});
    let color = COLORS[0], file = null;
    const text = h('textarea', {rows: 4, placeholder: 'What is on your mind?', maxlength: 700});
    const stage = h('div', {class: 'sface edit', style: `background:${color}`}, text);
    const sw = h('div', {class: 'swatches'});
    const hours = h('select', {}, [['24', '24 hours'], ['12', '12 hours'], ['6', '6 hours']].map(([v, t]) => h('option', {value: v}, t)));
    const fileNote = h('div', {class: 'muted'});
    const draw = () => {
      stage.style.background = file ? 'var(--fill)' : color;
      text.className = file ? '' : 'onbg';
      stage.classList.toggle('plain', !!file);
      put(sw, file ? null : COLORS.map(x => h('button', {class: 'swatch' + (x === color ? ' on' : ''), type: 'button', style: `background:${x}`, onclick: () => { color = x; draw(); }})));
      fileNote.textContent = file ? `${file.name}. The words above become its caption.` : '';
    };
    ctl.body.append(stage, sw, fileNote, h('div', {class: 'row'}, h('label', {}, 'Stays for ', hours)),
      h('div', {class: 'row'}, btn('Post', async () => {
        if (file) await upload('/status', {file, caption: text.value.trim(), durationHours: hours.value});
        else { if (!text.value.trim()) throw new Error('Write something, or add a photo or video'); await hub('POST', '/status', {text: text.value.trim(), backgroundColor: color, durationHours: Number(hours.value)}); }
        ctl.close(); refresh();
      }), btn('Photo or video', async () => { const f = await pickFile('image/*,video/*'); if (f) { file = f; draw(); } }, 'alt'), btn('Emoji', async () => { const e = await pickEmoji('Add an emoji'); if (e) text.value += e; }, 'alt')));
    draw(); text.focus();
  };
  const prompt = h('button', {class: 'prompt', type: 'button', onclick: () => attempt(composer)}, avatarEl({name: store.user.name, profilePictureUrl: store.user.profilePictureUrl}, 36), h('span', {}, mine.length ? 'Add to your status' : 'Share a status'));
  const rings = feed.length ? h('div', {class: 'rings'}, feed.map(g => h('a', {class: 'ring' + (g.unseenCount ? ' new' : ''), href: '#g' + g.user.id}, avatarEl({name: nameOf(g.user), profilePictureUrl: g.user.profilePictureUrl}, 52), h('span', {}, nameOf(g.user).split(' ')[0])))) : null;
  const groups = feed.map(g => h('div', {id: 'g' + g.user.id}, h('h3', {class: 'sub'}, nameOf(g.user) + (g.unseenCount ? `  (${g.unseenCount} new)` : '')), ...g.statuses.map(s => card(s, g.user))));
  return [prompt, rings, ...mine.map(s => card(s, store.user)), ...groups, !mine.length && !feed.length ? empty('No statuses right now.') : null].filter(Boolean);
}

/** Calls: ringing, call history with the way to call back, and call links. */
async function messengerCalls() {
  stopView();
  const [rows, links] = await Promise.all([hub('GET', '/calls'), hub('GET', '/calls/links/mine').catch(() => [])]);
  const box = h('div', {}), ring = h('div', {});
  const close = hubSocket(['calls'], e => {
    if (e.type === 'INCOMING') put(ring, h('div', {class: 'card'}, h('h3', {}, `${e.call.initiatorName || 'Someone'} is calling`), h('div', {class: 'row'},
      btn('Accept', async () => { put(ring); await enter(() => hub('POST', `/calls/${e.callId}/join`, {})); }),
      btn('Decline', async () => { put(ring); await hub('POST', `/calls/${e.callId}/decline`, {}); }, 'red'))));
    else if (e.type === 'ENDED') put(ring);
  });
  cleanup = close;
  const enter = async get => { await hubCall(await get(), box); const end = cleanup; cleanup = () => { close(); end(); }; };
  const dur = s => s ? (s >= 3600 ? Math.floor(s / 3600) + ' h ' : '') + (s >= 60 ? Math.floor(s / 60) % 60 + ' min ' : '') + (s % 60 ? s % 60 + ' s' : '') : '';
  const row = c => {
    const out = c.initiatorId === store.user.id;
    const others = (c.participants || []).filter(p => p.userId !== store.user.id);
    const who = c.title || (out ? (others[0]?.displayName || 'Call') : c.initiatorName || 'Call');
    return item({avatar: {name: who, profilePictureUrl: out ? others[0]?.profilePictureUrl : undefined}, title: who,
      badges: [badge(out ? 'Outgoing' : 'Incoming', 'role'), c.status === 'MISSED' || c.status === 'DECLINED' ? badge(c.status, 'warn') : null],
      sub: `${c.type === 'VIDEO' ? 'Video' : 'Voice'}  ${stamp(c.createdAt)}  ${dur(c.durationSeconds)}`.trim(),
      trailing: h('div', {class: 'acts'}, c.chatId && c.status !== 'ACTIVE' ? btn('Call back', async () => enter(() => hub('POST', '/calls', {chatId: c.chatId, type: c.type})), 'alt tiny') : null,
        btn('Remove', async () => { await hub('DELETE', `/calls/${c.id}`); refresh(); }, 'alt tiny'))});
  };
  return [ring, box,
    h('div', {class: 'card'}, h('h3', {}, 'Join a call'), h('div', {class: 'row'}, h('input', {id: 'calllink', placeholder: 'Paste a call link or code', style: 'flex:1;min-width:14rem'}),
      btn('Join', async () => { const v = document.getElementById('calllink').value.trim(); if (!v) throw new Error('Paste a link or code first'); await enter(() => hub('POST', `/calls/links/${encodeURIComponent(v.split('/').filter(Boolean).pop())}/join`, {})); }),
      menu('Create link', [['Video call link', 'VIDEO'], ['Voice call link', 'AUDIO']].map(([t, ty]) => ({text: t, fn: async () => {
        const c = await hub('POST', '/calls/links', {type: ty}); const url_ = c.linkUrl || c.url;
        if (navigator.clipboard) { await navigator.clipboard.writeText(url_); toast('Link copied'); } refresh();
      }})), 'alt'))),
    links.length ? h('div', {}, h('h3', {class: 'sub'}, 'Your call links'), h('div', {class: 'rows'}, links.map(l => item({title: l.title || (l.type === 'VIDEO' ? 'Video link' : 'Voice link'), badges: [badge(l.state || 'ACTIVE')], sub: `${l.joinedNow} in the call, ${l.totalJoins} joined in all  ${l.url || ''}`,
      trailing: h('div', {class: 'acts'}, btn('Copy', async () => { await navigator.clipboard.writeText(l.url); toast('Copied'); }, 'alt tiny'), btn('Revoke', async () => { await hub('POST', `/calls/links/${l.id}/revoke`, {}); refresh(); }, 'alt tiny'))})))) : null,
    h('h3', {class: 'sub'}, 'Recent calls'),
    h('div', {class: 'rows'}, rows.length ? rows.map(row) : [empty('No calls yet.')])].filter(Boolean);
}

const hubPages = [
  {title: 'Chats', sub: 'Private and group chats, live.', render: messengerChats},
  {title: 'Statuses', sub: 'Post a status and see the ones from people you follow.', render: messengerStatuses},
  {title: 'Calls', sub: 'Call history, incoming calls and call links.', render: messengerCalls},
  {title: 'Storage', admin: true, sub: 'Where this service keeps its files. A folder on this machine, or a NAS that is mounted on it.', render: () => storagePanel('messenger', '/api/v1/storage-settings')},
];
hubPages.push(explorerTab('messenger', ENDPOINTS));
boot('messenger', hubPages);
