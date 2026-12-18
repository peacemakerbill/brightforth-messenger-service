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
    msgs.replaceChildren(...rows.map(m => h('div', {class: 'bubble' + (m.senderId === store.user.id ? ' me' : '')},
      m.mediaUrl ? h('a', {href: m.mediaUrl, target: '_blank', rel: 'noopener'}, m.fileName || 'Attachment') : null,
      ' ' + (m.content || ''))));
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
boot('messenger', hubPages);
