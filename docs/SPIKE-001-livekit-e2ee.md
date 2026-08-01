# SPIKE-001: Publishing E2EE audio to a Chatto voice call

**Status:** Resolved — **yes**, via `@livekit/rtc-node`. The bot is TypeScript.
**Resolved:** 2026-08-01, against Chatto fork `0bc214a8`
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

## Outcome (2026-08-01)

**Candidate 1 works. A headless Node process using `@livekit/rtc-node` publishes
E2EE audio that Chatto's web frontend decodes correctly.** Candidates 2–5 were
not attempted — there was no need.

Versions: `@livekit/rtc-node` 0.13.33, `livekit-client` 2.18.10 (what the
frontend pins), `livekit-server` 1.13.4, Node 20, Chatto fork `0bc214a8`.

### Evidence

Spike code lived in `spike/` (removed once the real implementation landed —
see git history at `025fa75`; the maintained successor of its FFT verifier is
[`tools/verify/`](../tools/verify/README.md)). The bot logged in as a
normal user, called `JoinCall` → `GetCallToken`, connected to LiveKit with the
`e2ee_key`, and published a 440 Hz sine at amplitude 0.25. Verification was
FFT-based, not by ear — all three success criteria met:

1. **Decoded audio is the exact sine we sent.** A verifier page running the
   frontend's literal decode path (`livekit-client` 2.18.10 +
   `ExternalE2EEKeyProvider` + the e2ee worker, joined as a second user)
   measured a stable FFT peak at **439.5 Hz** (nearest 2.93 Hz bin to 440) with
   RMS **0.1773** — precisely 0.25/√2, so amplitude survived Opus intact.
   Repeating the measurement *inside the real Chatto frontend page* (headless
   Chrome as alice, WebAudio hooked before page load) gave the same numbers
   for the bot's stream: peak 439.5 Hz, RMS 0.1774.
2. **The bot appears as a normal participant** in the call panel alongside
   alice (screenshot verified).
3. **No E2EE console errors.** The only console line matching the frontend's
   `/e2ee|cryptor|encoded transform|insertable stream/i` guard was the benign
   `[info] setting up e2ee`, in both browser sessions.

Not tested: long-run stability, reconnect behavior, and key ratcheting (Chatto
uses one static key per call, so ratcheting shouldn't arise).

### How the key maps between SDKs

The frontend calls `ExternalE2EEKeyProvider.setKey(e2eeKey)` — the `e2ee_key`
string from `GetCallToken` is an opaque *passphrase* (43 chars in practice; do
**not** base64-decode it), run through PBKDF2 with livekit-client's default
ratchet salt. The matching rtc-node config, passed as the third argument to
`room.connect()`:

```js
encryption: {
  encryptionType: EncryptionType.GCM,
  keyProviderOptions: {
    sharedKey: new TextEncoder().encode(e2eeKey),   // raw UTF-8 passphrase bytes
    ratchetSalt: new TextEncoder().encode('LKFrameEncryptionKey'),
    ratchetWindowSize: 16,
    failureTolerance: -1,
    keyRingSize: 16,
    keyDerivationFunction: KeyDerivationFunction.PBKDF2,
  },
}
```

### Sharp edges found (will bite the real implementation)

- **rtc-node's TS types understate the FFI proto.** `KeyProviderOptions` in the
  FFI layer is proto2 with *required* `key_ring_size` and
  `key_derivation_function` fields the `.d.ts` doesn't declare, and
  `encryption_type` is also required. Omit any of them and `connect()` throws
  `cannot encode field … required field not set`. Every field above must be set
  explicitly — the option merge in `room.cjs` is shallow, so defaults don't
  fill nested gaps.
- **`KeyDerivationFunction.PBKDF2` is what matches the browser** for a
  string-passphrase key. HKDF will emit noise.
- **`mise dev-livekit` does not listen on 7880.** It binds port-base + 5
  (4005 with the default base of 4000), while `cli/chatto.toml` says
  `ws://localhost:7880`. Override with `CHATTO_LIVEKIT_URL=ws://localhost:4005`
  when starting the server, or nothing voice-related works.
- **The ConnectRPC mount prefix is `/api/connect/`**, e.g.
  `POST /api/connect/chatto.api.v1.VoiceCallService/JoinCall` with
  `Authorization: Bearer` and a JSON body.
- `GetCallTokenResponse` carries no LiveKit URL; the client must know it
  out-of-band (config/env for the bot).

### Decision

**TypeScript, single process, `@livekit/rtc-node` for the voice plane**,
consuming `@chatto/api-types` for the control plane. No process split, no
second language. Follow-up work proceeds against [DESIGN.md](DESIGN.md) step 2
(command plane).
