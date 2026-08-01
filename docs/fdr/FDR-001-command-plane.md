# FDR-001: Command Plane

**Status:** Active
**Last reviewed:** 2026-08-01

## Overview

The command plane is how users drive the bot: ordinary chat messages with a
`!` prefix, watched through Chatto's realtime projection stream and answered as
ordinary messages. It exists because Chatto has no slash commands, no
interactions, and no bot API — a normal user account with a bearer token is the
whole integration surface.

## Behavior

- The bot operates in every room its account is a member of (overridable with
  an explicit room list), up to the realtime retained-room cap.
- A command is a message whose body is `!<name> [args…]` — name starts with a
  letter, then letters/digits/hyphens. Anything else is silently ignored; the
  bot never replies "unknown command" noise into rooms.
- `!ping` → the bot posts `pong` in the same room. (The only command until the
  voice plane lands.)
- Commands are **live-only and exactly-once**: a command fires the first time
  its message is seen on a caught-up connection. Edits of an existing message
  never re-fire it, replayed history after a reconnect never re-fires it, and
  messages older than five minutes are never acted on.
- Consequence, by design: commands sent while the bot is down get no reply.
  Users retry; the bot never surprises a room by answering hours late.
- The bot survives restarts, server restarts, and network drops by resuming
  from a persisted cursor, falling back to a full reset when the cursor is
  rejected. Only a rejected token stops it.

## Design Decisions

### 1. Reduce the projection feed; do not treat it as an event bus

**Decision:** Implement a small pure reducer over the projection stream's
`reset` / `timeline replace` / `upsert` / `remove` operations, and derive
"new message" as *first sighting of a timeline event ID via an upsert*.
**Why:** Chatto's realtime protocol replicates state, not events — there is no
`MESSAGE_CREATE`. Upserts are idempotent and get replayed on resume; deriving
newness locally is what makes dispatch exactly-once without a server-side
dedupe surface.
**Tradeoff:** The reducer holds a bounded per-room timeline in memory, and
"new" is a client-side judgment that needs the age guard below as a backstop.

### 2. Live-only dispatch with an age guard

**Decision:** Dispatch only past the caught-up boundary, and never for
messages older than five minutes, even if they look new.
**Why:** A compacted reset wipes the seen-set, so history can reappear as
"new" upserts. The age guard makes the failure mode "a very recent command is
answered twice in a rare race" rather than "the bot replays a day of commands
into a room".
**Tradeoff:** Commands issued during an outage are dropped rather than queued.
For a music bot this is correct — a stale `!play` is worse than none.

### 3. Silent rejection of non-commands

**Decision:** Malformed or unknown commands get no reply.
**Why:** The command prefix lives in ordinary chat; `!!`, `!?`, and exclamation
marks in prose are conversation, not failed commands. A bot that corrects
people's punctuation trains rooms to hate it.
**Tradeoff:** Typos get no feedback. A future `!help` is the discoverable
surface instead.

### 4. Vendored generated clients

**Decision:** Vendor `@chatto/api-types` (generated ConnectRPC + realtime
types) into the repo rather than hand-rolling request shapes or blocking on
package publication.
**Why:** The package is `private: true` upstream; publishing is a fork change
that shouldn't gate the bot. Generated clients are Apache-2.0 and explicitly
safe to vendor. Hand-rolled shapes would silently drift from the fork.
**Tradeoff:** Refreshing the vendor tree is a manual step recorded in
`VENDORED.md`, and the `@bufbuild/protobuf` runtime must stay pinned to the
codegen version.

## Platform Constraints

- **Realtime protocol v2 over WebSocket** at `/api/realtime`, binary protobuf
  frames. A protocol bump or a JSON migration breaks the socket layer.
- **Resume cursors expire 24h after issue.** Rejection arrives as an error
  frame (`invalid_cursor` / `cursor_expired` / `replay_limit_exceeded`)
  followed by a close; the bot clears its cursor and re-subscribes fresh.
- **64 retained rooms per connection.** Membership beyond the cap is truncated
  with a warning; multi-connection fan-out is a future decision.
- **Sliding token TTL.** The held-open WebSocket keeps the token alive; a bot
  that stays connected effectively never re-authenticates. If the fork moves to
  fixed-TTL tokens, the bot needs a re-login path.
- **Room timelines are lazily materialised.** The bot hydrates each retained
  room after subscribing; without hydration, upserts for untouched rooms may
  never be delivered.
- **No bot accounts upstream** (issue #266): the bot is an ordinary user, so
  membership, permissions, and rate limits are the user-grade ones.

## Related

- **ADRs:** none yet.
- **FDRs:** none yet (voice join will be FDR-002).
- **Chatto FDRs/ADRs:** FDR-023 (auth/sessions, sliding TTL); FDR-902
  (webhooks — rejected as the integration surface here, post-only).
- [SPIKE-001](../SPIKE-001-livekit-e2ee.md) decided the language this plane is
  written in.
