# SPIKE-001 throwaway code

**This is spike code, not the bot.** It exists as the evidence trail for
[docs/SPIKE-001-livekit-e2ee.md](../docs/SPIKE-001-livekit-e2ee.md) and will be
deleted once the real implementation lands. Do not build on it.

Everything assumes the local stack from the `music-bot-live-verify` skill:
Chatto on `:4000` (started with `CHATTO_LIVEKIT_URL=ws://localhost:4005` and,
for the verifier page's cross-origin API calls,
`CHATTO_WEBSERVER_ALLOWED_ORIGINS='*'`), LiveKit via `mise dev-livekit` on
`:4005`, and a `musicbot` account created through the operator socket.

## bot/ — the E2EE publisher (the actual spike)

- `setup.mjs` — logs in as `alice` and `musicbot`, creates a `spike-voice`
  room, adds the bot, and writes `state.json` (gitignored — it holds bearer
  tokens).
- `run-bot.mjs` — `JoinCall` → `GetCallToken` → connects `@livekit/rtc-node`
  with the E2EE shared key → publishes a 440 Hz sine at amplitude 0.25 forever.

```sh
cd bot && npm i   # or bun i
node setup.mjs
node run-bot.mjs
```

## verifier/ — FFT-based listeners

Proof was measured, not eyeballed: a 440 Hz peak with RMS 0.25/√2 in the
decoded PCM, via two independent listeners.

- `main.js` + `worker-entry.js` + `index.html` + `serve.mjs` — a page using
  livekit-client 2.18.10 (the frontend's pin) with `ExternalE2EEKeyProvider` +
  the e2ee worker; joins as `bob`, subscribes to the bot, FFTs the audio into
  the DOM. Build with esbuild, serve on `:8123`.
- `drive-verifier.mjs` — drives that page in headless Chrome, reports the peak.
- `drive-chatto.mjs` — drives the *real Chatto frontend* as `alice`: login,
  join the call, FFT the bot's stream inside the page (WebAudio hooked before
  load), and grep the console for the frontend's E2EE error guard.

```sh
cd verifier && npm i
npx esbuild main.js --bundle --outfile=dist/main.js --format=iife --minify
npx esbuild worker-entry.js --bundle --outfile=dist/e2ee-worker.js --format=iife --minify
node serve.mjs &
node drive-verifier.mjs   # expects PEAK_HZ=439.5 (2.93 Hz FFT bins), RMS≈0.177
node drive-chatto.mjs     # same numbers measured inside the Chatto frontend
```
