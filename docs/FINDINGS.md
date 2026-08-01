# Findings: Chatto's bot-facing surface

Survey of what Chatto supports for programmatic clients today.

**Surveyed:** 2026-08-01, against `tha23rd/chatto` (`main` at `d8c8f628`).
File references below point at that tree and will drift.

## Summary

Chatto has no bot system. Of the three things a Discord-style bot depends on —
bot accounts, slash commands, rich embeds — the first is designed but unmerged,
and the other two do not exist. Everything a bot needs is nevertheless
reachable through the ordinary user-facing API.

## What exists

### Bearer-token API access

A normal user account is a fully capable programmatic client.

- Password login issues an opaque `cht_AT…` token
  (FDR-023, *Authentication & Sessions*).
- The token authenticates the whole `chatto.api.v1` ConnectRPC surface via
  `Authorization: Bearer …` (`cli/internal/http_server/request_auth.go:64`).
- The same token authenticates the realtime WebSocket, supplied as
  `bearer_token` in the client hello
  (`cli/internal/http_server/realtime.go:545`).
- **TTL is sliding on inactivity.** A bot holding a WebSocket open never goes
  idle, so the token effectively does not expire
  (`cli/internal/core/auth_tokens.go:269`).

OAuth 2.0 also exists but only supports `authorization_code`
(`cli/internal/http_server/oauth.go:166`) — no `client_credentials`, so it needs
a browser round-trip and is a poor fit for an unattended bot.

### Channel webhooks

The only first-class integration point (FDR-902). Discord-shaped: `POST` to a
secret URL with `{content, username, avatar_url}` plus multipart attachments
(`cli/internal/http_server/channel_webhooks.go:68`). Admin-managed, gated on
`server.manage`.

**Post-only.** A webhook cannot read the timeline, react, or respond. FDR-902
describes it as an integration point "without building a full bot". Not useful
here beyond one-way announcements.

### Voice

LiveKit, self-hosted alongside the server in the reference deployment
(`examples/dockercompose/compose.yml`).

`VoiceCallService` (`proto/chatto/api/v1/voice_calls.proto`) provides:

- `JoinCall(room_id)` — records the participant-joined fact. This is what
  *starts* a call when none is active
  (`cli/internal/connectapi/voice_calls.go:123`).
- `GetCallToken(room_id)` — returns `{token, e2ee_key, call_id}`. Fails
  `FAILED_PRECONDITION` when no call is active, so it must follow `JoinCall`
  (`cli/internal/connectapi/voice_calls.go:140`).
- `LeaveCall`, `ListActiveCalls`, `ListCallParticipants`.

The minted LiveKit grant is `RoomJoin` scoped to the call's room, with
`CanUpdateOwnMetadata`. Publish and subscribe are not explicitly set, so they
take LiveKit's permissive defaults — **publishing audio is allowed**
(`cli/internal/core/voice.go:110`).

### Realtime stream

`chatto.realtime.v1` is a **projection-replication protocol, not an event
gateway**. There is no `MESSAGE_CREATE`. A client receives ordered, idempotent
mutations of its authorised server view and is expected to reduce them into a
local store.

Relevant frames (`proto/chatto/realtime/v1/realtime.proto`):

- `RealtimeClientHello{protocol_version: 2, bearer_token}`
- `RealtimeSubscribeEvents{resume_cursor?, retained_room_ids[]}` — **max 64
  rooms**; omitting the cursor yields a compacted reset
- `RealtimeHydrateRoom{room_id}` — lazily materialises one room's timeline
- `RealtimeProjectionRoomTimelineEventUpsert` — new and edited messages
- `RealtimeProjectionReactionChange` — reaction add/remove
- `RealtimeCaughtUp{cursor}` — replay-to-live boundary; **cursors expire 24h
  after issue**

Consequence: the bot must implement a small reducer over
`reset` / `room_timeline_replace` / `upsert` / `remove` and persist a cursor.
This is the fiddliest part of the non-voice work.

## What does not exist

| Discord feature | Chatto |
|---|---|
| Bot accounts / bot tokens | Designed, unmerged — see below |
| Slash commands | Nothing. Composer autocomplete is `@` mentions and `:` emoji only |
| Interactions / ephemeral replies | Nothing |
| Rich embeds | **Explicitly rejected** |
| Buttons / select menus / modals | Nothing |

"Embed" in the codebase means link previews — OpenGraph/oEmbed metadata scraped
from URLs in message bodies (`proto/chatto/api/v1/link_previews.proto`), not
author-constructed embeds. FDR-902 decision 8 states it plainly: *"Chatto has no
embed concept"*, and renders platform events as markdown instead. Message bodies
are a restricted CommonMark subset.

### Bot accounts (upstream issue #266)

Milestone 0.5.0, still open. Design: bot accounts as first-class `User` records
with `kind: BOT` and `bot_owner_id`, dedicated `cht_BT…` tokens with fixed
expiry, and `bot.create` / `bot.manage` permissions. No scopes and no human PATs
in v1.

Branch `origin/hmans/bot-accounts-api-tokens` exists but is **stale**: last
commit 2026-06-18, based on the 0.3.1 GraphQL-era tree, and
`git merge-base` against current `main` fails outright. It is a rewrite, not a
rebase.

Our fork's local `docs/TODO-0-5.md` does not list bot-account work, so this is
not imminent. **Do not block on it.**

## The blocking constraint: mandatory voice E2EE

Chatto voice calls are unconditionally end-to-end encrypted. The frontend calls
`setE2EEEnabled(true)` with no opt-out path
(`apps/frontend/src/lib/state/server/voiceCall.svelte.ts:842`), using
`ExternalE2EEKeyProvider` seeded with the `e2ee_key` from `GetCallToken`.

Any participant publishing audio must encrypt frames with that shared key, or it
emits noise to every listener.

**This is a trust-model note worth stating clearly:** the *server* generates,
stores, and hands out the key (`cli/internal/core/call_model.go:278`,
returned in `GetCallTokenResponse.e2ee_key`). The encryption protects call media
from the SFU operator, not from Chatto. A server-side bot holding the key
therefore breaks no existing invariant — it is an ordinary room member. This is
purely a question of SDK capability, not of authorisation.

See [SPIKE-001](SPIKE-001-livekit-e2ee.md).

## Reusable substrate already in the repo

`packages/api-types` (`@chatto/api-types`) — generated ConnectRPC and realtime
TypeScript clients, exporting `./api/*`, `./realtime/*`, `./admin/*`. It is
deliberately **Apache-2.0** under `REUSE.toml` as an integration surface, unlike
the AGPL server.

Two caveats:

- `"private": true` — not published. Publishing it is a small fork change with
  large leverage: every future bot gets typed clients for free.
- Versioned in lockstep with the server (`0.4.0-beta.4` at time of survey).
  Clients should gate on `ServerDiscoveryService.GetServer` protocol
  capabilities rather than pinning a server version.

## Implementation-validated addendum (2026-08-01, verified through `1e899220`)

Everything above held up during implementation. Facts the survey did not
capture, discovered the hard way and load-bearing for any future client:

- **The ConnectRPC mount prefix is `/api/connect/`** — e.g.
  `POST /api/connect/chatto.api.v1.MessageService/CreateMessage` with
  `Authorization: Bearer` and a JSON or binary body.
- **Reactions speak gemoji shortcode names, not Unicode.** `AddReaction` with
  `"⏭️"` fails `invalid_argument: unsupported emoji`; `"next_track_button"`
  works, and realtime reaction events carry the same shortcodes
  (`cli/internal/core/emoji.go`).
- **Realtime reaction changes ride timeline upserts**
  (`room_timeline_event_upsert.reaction_change`), not a standalone projection
  operation.
- **`Message.id` is the stable message *event* ID**, directly usable for
  `UpdateMessage` and `AddReaction` from the `CreateMessage` response.
- **`GetCallToken` carries no LiveKit URL**; clients must know the SFU address
  out of band.
- **LiveKit stereo publishing needs help.** The Rust SDK (and therefore
  `@livekit/rtc-node`) never signals `stereo=1` in its publisher offer, the
  SFU's answer mirrors the offer, and libwebrtc then encodes mono. The bot
  works around it with a local signaling proxy (FDR-002 decision 5).
- Resume-cursor rejection arrives as a realtime `error` frame
  (`invalid_cursor` / `cursor_expired` / `replay_limit_exceeded`) followed by
  a close; re-subscribing without a cursor yields the compacted reset.
