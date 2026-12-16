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
async function openChat(c, box) {
  if (cleanup) { cleanup(); cleanup = null; }
  const seen = new Map();
  const msgs = h('div', {class: 'chat'}), call = h('div', {}), state = h('span', {class: 'muted'}, 'connecting...');
  const draw = () => {
    msgs.replaceChildren(...[...seen.values()].sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)))
      .map(m => h('div', {class: 'bubble' + (m.senderId === store.user.id ? ' me' : '')}, m.text)));
    msgs.scrollTop = msgs.scrollHeight;
  };
  const load = async () => { for (const m of await api('messenger', 'GET', `/api/v1/conversations/${c.id}/messages`)) seen.set(m.id, m); draw(); };
  const ws = new WebSocket(url('messenger', '/ws/chat').replace(/^http/, 'ws'));
  ws.onopen = async () => { ws.send(await freshToken()); state.textContent = 'live'; };
  ws.onclose = () => { state.textContent = 'disconnected (reopen the chat to reconnect)'; };
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.conversationId === c.id) { seen.set(m.id, m); draw(); } };
  cleanup = () => ws.close();
  const f = form('New message', [{name: 'text', label: 'Message'}], 'Send', async v => {
    if (!v.text.trim()) return;
    const m = await api('messenger', 'POST', `/api/v1/conversations/${c.id}/messages`, {clientId: uid(), text: v.text});
    seen.set(m.id, m); draw(); f.reset();
  });
  box.replaceChildren(h('div', {class: 'card'}, h('h3', {}, c.type === 'GROUP' ? (c.name || 'Group') : 'Private chat'), state, msgs,
    h('div', {class: 'row'}, btn('Video call', async () => {
      const grant = await api('messenger', 'POST', `/api/v1/conversations/${c.id}/call`, {});
      const closeChat = cleanup; await joinCall(grant, call); const endCall = cleanup; cleanup = () => { closeChat(); endCall(); };
    }))), call, f);
  await load();
}
boot('messenger', [
  {title: 'Chats', sub: 'Private and group conversations, live over WebSocket.', render: async () => {
    const rows = await api('messenger', 'GET', '/api/v1/conversations'), box = h('div', {});
    return [h('div', {class: 'card'}, h('h3', {}, 'Conversations'), rows.length ? h('div', {class: 'row'}, rows.map(c => btn(c.type === 'GROUP' ? (c.name || 'Group') : 'Private: ' + (c.members.find(m => m !== store.user.id) || ''), () => openChat(c, box), 'alt'))) : h('p', {class: 'muted'}, 'No conversations yet.')), box];
  }},
  {title: 'New chat', sub: 'One user ID makes a private chat. More IDs or a name make a group.', render: () =>
    form('Start a conversation', [{name: 'members', label: 'User IDs, separated by commas'}, {name: 'name', label: 'Group name (empty for private)'}], 'Create',
      async v => { await api('messenger', 'POST', '/api/v1/conversations', {members: list(v.members), name: v.name || null}); show(0); })},
  {title: 'Meetings', sub: 'Schedule a Zoom-style meeting and join it.', render: async () => {
    const rows = await api('messenger', 'GET', '/api/v1/meetings'), call = h('div', {});
    return [form('Schedule a meeting', [{name: 'title', label: 'Title'}, {name: 'startsAt', label: 'Starts', type: 'datetime-local'}, {name: 'invitees', label: 'Invitee user IDs, separated by commas'}], 'Schedule', async v => {
        if (!v.startsAt) throw new Error('Pick a date and time');
        await api('messenger', 'POST', '/api/v1/meetings', {title: v.title, startsAt: new Date(v.startsAt).toISOString(), invitees: list(v.invitees)}); refresh();
      }), call,
      ...(rows.length ? rows.map(m => h('div', {class: 'card'}, h('h3', {}, m.title), h('div', {class: 'muted'}, new Date(m.startsAt).toLocaleString()),
        h('div', {class: 'row'}, btn('Join', async () => { if (cleanup) cleanup(); await joinCall(await api('messenger', 'POST', `/api/v1/meetings/${m.id}/token`, {}), call); })))) : [empty('No meetings yet.')])];
  }},
]);
