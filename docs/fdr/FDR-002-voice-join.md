# FDR-002: Voice Join

**Status:** Active
**Last reviewed:** 2026-08-01

## Overview

Voice join is the bot's entry into a room's end-to-end-encrypted voice call:
`!join` puts the bot into the call as an ordinary participant publishing an
audio track, `!leave` takes it out. It exists as its own feature (ahead of the
queue and `!play`) because E2EE publishing is the platform-riskiest part of the
bot; everything the queue later plays flows through this join/publish path
unchanged.

## Behavior

- `!join` joins the voice call the *user* is currently in, even when the
  command was typed in a different room; the reply names the call's room when
  it differs. If the user is in no call, it falls back to this room's call —
  starting one if none is active — so `!join` still summons the bot ahead of
  time. Joining is silent; sound comes from the queue (`!play`, FDR-003). The
  bot appears in the call UI like any participant. `!play` joins implicitly
  (always its own room's call).
- `!leave` leaves the call. If the bot is the last participant, the call ends
  on the server's schedule, not instantly.
- One call per room at a time; `!join` while already joined says so instead of
  reconnecting. Calls in different rooms are independent.
- If the bot's media connection drops, it leaves cleanly rather than lingering
  as a silent ghost participant; `!join` re-enters.
- If the bot is alone in the call for 2 continuous minutes (everyone left, or
  it was summoned into an empty call), it leaves on its own. Anyone joining
  during the countdown cancels it; the call emptying again restarts it from
  zero. Emptiness is read from LiveKit participant events, so it reflects the
  media room, not Chatto-side call state.
- Deployments without a configured LiveKit URL get a clear "voice is not
  configured" reply instead of a failure.

## Design Decisions

### 1. Sessions are single-use because keys are per-call

**Decision:** A voice session is created at `!join` and destroyed at `!leave`
or disconnect; rejoining always builds a new connection with a fresh
`GetCallToken`.
**Why:** The E2EE key is minted per call. Reusing a connection (or a cached
key) across call boundaries would decrypt to noise for everyone. Single-use
sessions make key rotation a non-event — verified live: leave, call end,
rejoin on a new call ID decodes cleanly.
**Tradeoff:** Rejoin pays full connection setup each time. Irrelevant at this
scale.

### 2. One decode pipeline: everything is a file to ffmpeg

**Decision:** All audio goes through one ffmpeg decode to a single wire
format — 48 kHz **stereo** s16le — framed and fed to the SDK's paced audio
source, published with music-tuned Opus settings (192 kbps, DTX and RED off).
**Why:** One format means one framing implementation (the unit-testable part)
and no per-source audio bugs; ffmpeg's input universality is the whole
sourcing strategy. Stereo and the encoder overrides exist because the SDK's
defaults are speech-tuned and audibly degraded music.
**Tradeoff:** An ffmpeg process per playback, and double the PCM volume of
mono. Fine for a music bot.

### 5. A local signaling proxy fixes stereo negotiation

**Decision:** Voice sessions connect to LiveKit through an in-process
WebSocket proxy that adds `stereo=1;sprop-stereo=1` to the Opus fmtp of the
SFU's *answer* on its way to the SDK.
**Why:** libwebrtc configures its Opus encoder from the remote answer. The
Rust SDK never offers stereo in the standard topology, the SFU mirrors the
offer, and the encoder silently downmixed our stereo source to mono —
measured with a distinct-tone-per-channel signal, then re-measured at ~90 dB
channel separation with the proxy in place. No SDK option, publish flag, or
server config reaches this; rewriting one SDP line in transit does.
**Tradeoff:** A protocol-aware shim that must forward the signal socket
faithfully (headers carry the auth). It is deliberately deletable: the day
`rust-sdks` signals stereo for multichannel sources, the proxy goes.

### 3. Publish-only membership

**Decision:** The bot joins with subscriptions disabled — it publishes audio
and receives none.
**Why:** It has no use for inbound audio, and not decrypting N participant
streams keeps CPU flat on the two-vCPU VPS.
**Tradeoff:** Features that would listen (voice activity ducking, recording)
would need this revisited. None are planned.

### 4. Joining is silent

**Decision:** `!join` produces no audio; only queue playback does.
**Why:** With the queue in place (FDR-003), audible end-to-end verification
comes from actually playing something; a join jingle is noise. (During step 3
`!join` played a test tone, which was that step's whole deliverable — the
queue replaced it.)
**Tradeoff:** Verifying the publish path now requires a `!play`, not just a
`!join`. The live-verify harness does exactly that.

### 6. Auto-leave watches LiveKit participants, not Chatto call state

**Decision:** The empty-call countdown (2 minutes alone → leave) is driven by
rtc-node's `ParticipantConnected`/`ParticipantDisconnected` events on the
already-open room connection, seeded once after connect. The countdown itself
is a pure clock-injectable unit (`empty-call-timer.ts`) so the arm/cancel/
restart semantics are unit-tested without LiveKit.
**Why:** The realtime stream deliberately drops call events, so the Chatto-side
alternative is polling `ListCallParticipants` — extra RPCs to approximate what
the media room already pushes for free. The media room is also the truth that
matters: it is who would actually hear the bot.
**Tradeoff:** If someone is "in the call" per Chatto but not connected to the
SFU, the bot counts them as absent. That state is transient and self-corrects
when they connect.

### 7. `!join` follows the user, not the room

**Decision:** `!join` resolves the caller's active call with one
`ListActiveCalls` RPC (its per-call participant lists include the caller) and
joins that room's call; only when the caller is in no visible call does it
fall back to the command's room.
**Why:** The natural mental model is "come play music where I am", and the
text chatter often happens in a different room from the call.
`ListActiveCalls` is already scoped to rooms the bot is a member of, so any
call it returns is joinable.
**Tradeoff:** The bot can be summoned into a room outside its operated
realtime set (membership is all voice needs), where reaction controls and
commands won't reach it — the existing startup-only room-membership wart,
not a new failure mode. `!play` still targets its own room's call.

- **Mandatory voice E2EE.** The key from `GetCallToken` is a passphrase run
  through PBKDF2 with livekit-client's default salt; the bot must match that
  derivation exactly (see SPIKE-001, including the FFI fields rtc-node's types
  omit). If the frontend ever changes provider or derivation, the bot emits
  noise until matched.
- **`JoinCall` before `GetCallToken`** — the token RPC fails
  `FAILED_PRECONDITION` unless a call is active, and `JoinCall` is what makes
  one active.
- **No LiveKit URL in the API.** `GetCallToken` returns token/key/call-ID
  only; the SFU address is deployment configuration (`LIVEKIT_URL`).
- **Call lifetime is server-owned.** Calls persist briefly after the last
  participant leaves; "rejoin" within that window is the *same* call and key.
  The bot doesn't need to care — but tests do.
- **`@livekit/rtc-node` is pinned exactly** (with its FFI bindings package).
  The E2EE options rely on proto2-required fields absent from its TS types;
  upgrades are deliberate, live-verified events.
- **Bun runs the N-API FFI addon.** Verified live end to end; a Bun upgrade
  that breaks N-API would take the voice plane down while chat keeps working.
- **The Rust SDK authenticates LiveKit signaling via request headers**, not
  the URL query — anything sitting between the bot and the SFU (the stereo
  proxy) must forward them.
- **Stereo depends on the signaling proxy** (decision 5). If LiveKit's SDP
  shapes change or `rust-sdks` starts signaling stereo itself, revisit.

## Related

- **ADRs:** none yet.
- **FDRs:** [FDR-001](FDR-001-command-plane.md) delivers the commands that
  drive this. FDR-003 (queue & sourcing) will build on the playback pipeline.
- [SPIKE-001](../SPIKE-001-livekit-e2ee.md) — the E2EE recipe this implements.
