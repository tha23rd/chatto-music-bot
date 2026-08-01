// SPIKE-001 setup: seed a room with musicbot as member, via Chatto's ConnectRPC JSON API.
// Writes state to state.json (tokens go to the file, never to stdout).
const BASE = process.env.CHATTO_URL ?? 'http://localhost:4000';
import { writeFileSync } from 'node:fs';

async function login(login, password) {
  const r = await fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ login, password }),
  });
  const j = await r.json();
  if (!j.success || !j.token) throw new Error(`login failed for ${login}: HTTP ${r.status}`);
  return { token: j.token, userId: j.user?.id ?? j.user?.userId ?? null };
}

async function rpc(token, service, method, body) {
  const r = await fetch(`${BASE}/api/connect/${service}/${method}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
  });
  const text = await r.text();
  if (!r.ok) throw new Error(`${method} failed: HTTP ${r.status} ${text.slice(0, 300)}`);
  return JSON.parse(text);
}

const alice = await login('alice', 'foobar123');
const bot = await login('musicbot', 'foobar123');
console.log('logged in: alice + musicbot (tokens withheld)');

const groups = await rpc(alice.token, 'chatto.api.v1.RoomDirectoryService', 'ListRoomGroups', {});
console.log('groups:', JSON.stringify(groups).slice(0, 400));
const groupId = groups.groups?.[0]?.id ?? groups.roomGroups?.[0]?.id;
if (!groupId) throw new Error('no room group found');

const room = await rpc(alice.token, 'chatto.api.v1.RoomService', 'CreateRoom', {
  name: 'spike-voice', groupId,
});
const roomId = room.room?.id ?? room.roomId ?? room.id;
console.log('room created:', roomId);

// find musicbot's user id if login response didn't give it
let botUserId = bot.userId;
if (!botUserId) {
  const viewer = await rpc(bot.token, 'chatto.api.v1.ViewerService', 'GetViewer', {});
  botUserId = viewer.viewer?.user?.id ?? viewer.user?.id;
}
console.log('bot user id:', botUserId);

await rpc(alice.token, 'chatto.api.v1.RoomService', 'AddMember', { roomId, userId: botUserId });
console.log('musicbot added to room');

writeFileSync(new URL('./state.json', import.meta.url), JSON.stringify({
  base: BASE, roomId, groupId, botUserId,
  aliceToken: alice.token, botToken: bot.token,
}, null, 2), { mode: 0o600 });
console.log('state.json written');
