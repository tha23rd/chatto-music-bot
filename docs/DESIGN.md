# Design

Target architecture for the Chatto music bot. Read
[FINDINGS.md](FINDINGS.md) first for what the platform actually supports.

## Constraints that shape everything

1. **No slash commands, no embeds, no buttons.** All interaction happens through
   ordinary messages and reactions.
2. **Voice is mandatorily E2EE.** Publishing audio requires encrypting frames
   with a server-issued shared key. See [SPIKE-001](SPIKE-001-livekit-e2ee.md).
3. **Realtime is a projection feed, not an event gateway.** The bot maintains a
   reducer and a resume cursor rather than handling discrete events.
4. **The bot is a singleton per call.** Do not design for horizontal scaling of
   the voice path.

## Three planes

### 1. Identity

Start with an ordinary user account, created out-of-band via the operator API:

```sh
chatto operator user create   # then password-login once, keep the cht_AT… token
```

The token's TTL is sliding on inactivity and the bot holds a WebSocket
permanently, so it does not expire in practice.

Migrating to real bot accounts (upstream #266) later is a token-string swap, so
this decision is cheap to reverse. Do not wait for #266.

**Store the token as a secret.** It is equivalent to full account access —
there are no token scopes in Chatto.

### 2. Command plane

```
WS connect
  → RealtimeClientHello{protocol_version: 2, bearer_token}
  → RealtimeSubscribeEvents{retained_room_ids: [<music room>]}
  → reduce: reset / room_timeline_replace / upsert / remove
  → persist cursor from RealtimeCaughtUp
```

Watch `RealtimeProjectionRoomTimelineEventUpsert` for command messages, and
`RealtimeProjectionReactionChange` for transport controls. Both arrive on the
one socket.

Replies go out over ConnectRPC via `MessageService.CreateMessage`.

**Cursor discipline:** cursors expire 24h after issue. Persist the newest one
from each `RealtimeCaughtUp` and fall back to a compacted reset when it is
rejected. Do not treat a reset as an error path — it is normal.

### 3. Voice plane

```
VoiceCallService.JoinCall(room_id)      # starts the call if none is active
VoiceCallService.GetCallToken(room_id)  # → {token, e2ee_key, call_id}
  → connect to LiveKit with E2EE key set
  → publish Opus audio track
```

Order matters: `GetCallToken` returns `FAILED_PRECONDITION` when no call is
active, and `JoinCall` is what makes one active.

Audio path: `yt-dlp` → `ffmpeg` → Opus at 48 kHz → LiveKit publish. Publish at
music quality; the `AudioPresets.speech` profile the frontend uses is wrong for
this.

Track `call_id` and drop stale work when it changes — the frontend uses it the
same way to ignore events from previous calls in the same room.

## Interaction design, given no embeds

The absence of embeds and buttons pushes toward a design that is arguably better
than the Discord equivalent:

| Need | Mechanism |
|---|---|
| Invoke | `!play <query>` prefix, or `@musicbot play <query>` |
| Now playing | **One message, edited in place** via `UpdateMessage` — a live-mutating markdown block rather than a static embed |
| Transport controls | Reactions on the now-playing message (⏯ ⏭ ⏹), observed through `RealtimeProjectionReactionChange` |
| Queue | Markdown list, also edited in place |

The now-playing message is the centrepiece. Because it is edited rather than
reposted, the room does not fill with stale player cards, and every client sees
the update through the normal timeline path.

**Rate-limit awareness:** editing on every progress tick would spam the event
log, which is durable. Throttle now-playing edits to track changes and explicit
state transitions, not a progress timer.

## Deployment

Its own container in the existing Chatto compose stack, alongside `chatto`,
`nats`, `livekit`, and `caddy`. It reaches the Chatto API over the internal
network and LiveKit directly. See
[deploy/compose.snippet.yml](../deploy/compose.snippet.yml).

No new infrastructure is required — a working Chatto voice deployment already
runs the LiveKit that this depends on.

## Language and runtime

**Undecided, deliberately.** [SPIKE-001](SPIKE-001-livekit-e2ee.md) resolves it.

Presumptive default is TypeScript on Node, because `@chatto/api-types` is
generated TypeScript and that removes all client plumbing. If the spike shows
E2EE publishing is only reachable through the Rust SDK, the voice plane moves
to Rust — possibly as a separate process from a TypeScript control plane.

Do not scaffold an application skeleton before the spike resolves.

## Build order

1. **[SPIKE-001](SPIKE-001-livekit-e2ee.md)** — publish an E2EE sine wave into a
   real Chatto call. Binary outcome; decides the language.
2. **Command plane** — connect, reduce, respond to `!ping`. No audio.
3. **Voice join** — join a call, publish a fixed audio file end to end.
4. **Queue and sourcing** — `yt-dlp`/`ffmpeg`, queue state, `!play`.
5. **Now-playing surface** — edited message plus reaction controls.
6. **Extract** the reducer and auth into a shared client library, once the
   casino bot needs it. Not before.

Step 6 is where "one-off bot" turns into "bot platform". Roughly 80% of this
work is reusable by any future Chatto bot; the queue and audio sourcing are the
only genuinely music-specific parts. Resist building the framework first — the
reducer is the natural seam and it will be obvious when to cut it.

## Open questions

- Does the bot need to appear in the member list, or be hidden? FDR-902 hides
  webhook users; the same question applies here and is unresolved upstream.
- Should the bot auto-leave an empty call, and on what delay?
- Multi-room: one process per room, or one process multiplexing rooms? The
  realtime 64-room cap is not the binding constraint — concurrent LiveKit
  publishes are.
- Permissions: the bot account needs room membership. Whether it should hold any
  elevated role at all is worth deciding before it is created.
