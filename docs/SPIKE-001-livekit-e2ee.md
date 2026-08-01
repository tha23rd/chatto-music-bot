# SPIKE-001: Publishing E2EE audio to a Chatto voice call

**Status:** Open — blocks all implementation work
**Owner:** unassigned

## The question

Can a headless, server-side process publish an audio track into a Chatto voice
call such that Chatto's web frontend decodes it correctly?

This is binary, and it decides the bot's implementation language. Do not write
application code before it is answered.

## Why it is in doubt

Chatto voice calls are unconditionally end-to-end encrypted. The frontend calls
`setE2EEEnabled(true)` with no opt-out, seeding an `ExternalE2EEKeyProvider`
with the `e2ee_key` returned by `VoiceCallService.GetCallToken`
(`apps/frontend/src/lib/state/server/voiceCall.svelte.ts:842`).

A publisher that does not encrypt frames with that key produces noise for every
listener. LiveKit's browser E2EE implementation depends on Insertable Streams
running in a Web Worker — a browser API with no server-side equivalent — so
support has to come from whichever SDK we use.

Note this is *not* an authorisation problem. The Chatto server generates and
distributes the key (`cli/internal/core/call_model.go:278`), so the encryption
protects media from the SFU operator rather than from Chatto. A bot holding the
key is an ordinary room member. The only question is SDK capability.

## Candidate approaches, in order of preference

### 1. `@livekit/rtc-node`

Node bindings over the LiveKit Rust SDK. The Rust SDK has a real `e2ee` module
with a key provider and frame cryptor, and the bindings are the most likely path
to E2EE publishing from a Node process.

**If this works, it is the answer** — it keeps the whole bot in TypeScript and
lets it consume `@chatto/api-types` directly with no cross-process split.

*Verify:* that the Node bindings actually expose the E2EE key provider, not just
the Rust crate underneath.

### 2. LiveKit Rust SDK directly

Known to support E2EE. Costs a second language and probably a process split: a
TypeScript control plane talking to a Rust voice worker. Acceptable but
noticeably more machinery.

### 3. `server-sdk-go`

Can publish tracks. **E2EE frame-cryptor support is unverified** — this is the
specific thing that was not confirmed during the survey. Worth ten minutes to
check before assuming, since a Go bot would sit closest to the server codebase.

### 4. Headless Chromium running `livekit-client`

Guaranteed to work, because it is byte-for-byte the code path the frontend
already uses. Feed audio through a virtual input device. Heavy, awkward to
operate, and unpleasant in a container — but it is the fallback that cannot
fail, and worth keeping in reserve rather than dismissing.

### 5. Change Chatto to make E2EE optional

Last resort. It weakens a property every existing call currently has, and it is
a fork change with upstream-merge cost. If it comes to this, prefer a narrow
per-call opt-out over a global switch, and write it up as an ADR in the fork
rather than a quiet config flag.

## Method

1. Stand up a local Chatto with LiveKit configured. The repo's
   `examples/dockercompose/compose.yml` has a working topology; `mise dev` plus
   a local LiveKit also works.
2. Create a throwaway user, log in, capture the `cht_AT…` bearer token.
3. From a browser client, join a voice call in a test room so a call is active.
4. From the spike process, call `JoinCall` then `GetCallToken` for that room and
   capture `{token, e2ee_key, call_id}`.
5. Connect to LiveKit with the token, set the E2EE key, and publish a generated
   440 Hz sine wave. Not a file — a sine wave makes "is it decoding correctly"
   audible instantly.
6. Listen in the browser client.

## Success criteria

- A clean 440 Hz tone is audible in the Chatto web frontend.
- The bot appears as a normal participant in the call UI.
- No E2EE errors in the frontend console. The frontend already pattern-matches
  these — see the `/e2ee|cryptor|encoded transform|insertable stream/i` guard at
  `apps/frontend/src/lib/state/server/voiceCall.svelte.ts:159`.

Partial credit is a real outcome here: if the participant joins and appears but
audio is garbled, that isolates the failure to frame encryption specifically,
which is a useful result and probably means the key provider is wired but the
cryptor is not.

## Output

Record the outcome in this file, then open follow-up work against
[DESIGN.md](DESIGN.md) step 2 with the language decided.
