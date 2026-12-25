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
const hubPages = [
  {title: 'Chats', sub: 'Private and group chats, live over STOMP.', render: async () => {
    stopView();
    const rows = await hub('GET', '/chats'), box = h('div', {});
    return [form('Find someone', [{name: 'q', label: 'Name or username'}], 'Search', async v => {
        const people = await hub('GET', '/users/search?query=' + encodeURIComponent(v.q));
        box.replaceChildren(h('div', {class: 'card'}, h('h3', {}, people.length ? 'Start a chat with' : 'Nobody found'),
          h('div', {class: 'row'}, people.map(p => btn(nameOf(p), async () => {
            const c = await hub('POST', '/chats/private', {otherUserId: p.id});
            await openHubChat({...c, otherUser: p}, box);
          }, 'alt')))));
      }),
      h('div', {class: 'card'}, h('h3', {}, 'My chats'), rows.length ? h('div', {class: 'row'}, rows.map(c =>
        btn(c.chatType === 'GROUP' ? (c.groupName || 'Group') : nameOf(c.otherUser), () => openHubChat(c, box), 'alt'))) : h('p', {class: 'muted'}, 'No chats yet.')), box];
  }},
  {title: 'Groups', sub: 'Create groups and join them with an invite code.', render: async () => {
    stopView();
    return [form('New group', [{name: 'name', label: 'Name'}, {name: 'description', label: 'Description (optional)'}], 'Create', async v => {
        const q = new URLSearchParams({name: v.name}); if (v.description) q.set('description', v.description);
        await hub('POST', '/groups?' + q, {}); show(0);
      }),
      form('Join with an invite code', [{name: 'code', label: 'Code'}], 'Join', async v => {
        await hub('POST', `/group-invites/${encodeURIComponent(v.code.trim())}/join`, {}); show(0);
      })];
  }},
  {title: 'Statuses', sub: 'Post a status and see the ones from people you follow.', render: async () => {
    stopView();
    const [mine, feed] = await Promise.all([hub('GET', '/status/mine'), hub('GET', '/status/feed')]);
    const card = (s, who) => h('div', {class: 'card'}, h('h3', {}, who),
      s.text || s.caption ? h('p', {}, s.text || s.caption) : null,
      s.mediaUrl ? h('p', {}, h('a', {href: s.mediaUrl, target: '_blank', rel: 'noopener'}, s.fileName || 'Open media')) : null,
      h('div', {class: 'muted'}, `${s.stats?.views ?? 0} views, ${s.stats?.likes ?? 0} likes, ${s.stats?.comments ?? 0} comments`),
      h('div', {class: 'row'}, s.mine
        ? btn('Delete', async () => { await hub('DELETE', `/status/${s.id}`); refresh(); }, 'red')
        : btn(s.likedByMe ? 'Unlike' : 'Like', async () => { await hub(s.likedByMe ? 'DELETE' : 'PUT', `/status/${s.id}/like`, {}); refresh(); }, 'alt')));
    const f = form('New status', [{name: 'text', label: 'Text or caption'}, {name: 'file', label: 'Photo, video or audio (optional)', type: 'file'}], 'Post', async v => {
      const file = f.querySelector('input[type=file]').files[0];
      if (file) await upload('/status', {file, caption: v.text}); else await hub('POST', '/status', {text: v.text});
      refresh();
    });
    const rows = [...mine.map(s => card(s, 'My status')), ...feed.flatMap(g => g.statuses.map(s => card(s, nameOf(g.user))))];
    return [f, ...(rows.length ? rows : [empty('No statuses right now.')])];
  }},
  {title: 'Calls', sub: 'Call history, incoming calls and call links.', render: async () => {
    stopView();
    const rows = await hub('GET', '/calls'), box = h('div', {}), ring = h('div', {});
    const close = hubSocket(['calls'], e => {
      if (e.type === 'INCOMING') ring.replaceChildren(h('div', {class: 'card'}, h('h3', {}, `${e.call.initiatorName || 'Someone'} is calling`), h('div', {class: 'row'},
        btn('Accept', async () => { ring.replaceChildren(); await enter(() => hub('POST', `/calls/${e.callId}/join`, {})); }),
        btn('Decline', async () => { ring.replaceChildren(); await hub('POST', `/calls/${e.callId}/decline`, {}); }, 'red'))));
      else if (e.type === 'ENDED') ring.replaceChildren();
    });
    cleanup = close;
    const enter = async get => { await hubCall(await get(), box); const endCall = cleanup; cleanup = () => { close(); endCall(); }; };
    return [ring, box,
      form('Join with a link or code', [{name: 'code', label: 'Link or code'}], 'Join', async v => {
        const code = v.code.split('/').filter(Boolean).pop();
        await enter(() => hub('POST', `/calls/links/${encodeURIComponent(code)}/join`, {}));
      }),
      h('div', {class: 'card'}, h('h3', {}, 'Call links'), h('div', {class: 'row'}, btn('Create a video call link', async () => {
        const c = await hub('POST', '/calls/links', {type: 'VIDEO'}); const v = await dialog('Share this link', {fields: [{name: 'link', label: 'Link', value: c.linkUrl}], ok: 'Copy link', cancel: 'Close'});
        if (v && navigator.clipboard) { await navigator.clipboard.writeText(c.linkUrl); toast('Link copied'); }
      }, 'alt'))),
      ...(rows.length ? rows.map(c => h('div', {class: 'card'}, h('h3', {}, c.title || `${c.type === 'VIDEO' ? 'Video' : 'Voice'} call`),
        h('div', {class: 'muted'}, c.status.toLowerCase() + (c.durationSeconds ? `, ${c.durationSeconds}s` : '')))) : [empty('No calls yet.')])];
  }},
  {title: 'Storage', admin: true, sub: 'Where this service keeps its files. A folder on this machine, or a NAS that is mounted on it.', render: () => storagePanel('messenger', '/api/v1/storage-settings')},
];
hubPages.push(explorerTab('messenger', ENDPOINTS));
boot('messenger', hubPages);
