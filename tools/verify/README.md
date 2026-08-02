# Live-verification harness

Tooling behind the `music-bot-live-verify` skill. It proves the voice plane
with measurements, not ears: a page running the frontend's exact decode path
(`livekit-client` + `ExternalE2EEKeyProvider` + the e2ee worker) joins the
call as a second user and FFTs the decoded PCM; playwright scripts drive the
real Chatto frontend for the command plane.

Everything here assumes the local stack from the skill (Chatto on `:4000`
with `CHATTO_LIVEKIT_URL=ws://localhost:4005` and
`CHATTO_WEBSERVER_ALLOWED_ORIGINS='*'`, LiveKit via `mise dev-livekit`).

## Setup

```sh
bun install
bunx esbuild main.js --bundle --outfile=dist/main.js --format=iife --minify
bunx esbuild worker-entry.js --bundle --outfile=dist/e2ee-worker.js --format=iife --minify
# per-channel stereo analysis instead: bundle main-stereo.js as dist/main.js

cat > state.json <<EOF   # gitignored; bob must be a member of the room
{"base":"http://localhost:4000","roomId":"<room>","bobToken":"<bob cht_AT…>","livekitUrl":"ws://localhost:4005"}
EOF
node serve.mjs &         # verifier page on :8123 (also serves test wavs put here)
```

## Scripts

| Script | What it does |
|---|---|
| `drive-voice.mjs '<cmd>' '<expect>'` | sends a command as alice in the room, asserts the reply text renders |
| `drive-verifier.mjs` | joins as bob, reports the FFT peak of the bot's decoded audio |
| `drive-stereo.mjs` | per-channel FFT + negotiated Opus fmtp + wire bitrate (needs `main-stereo.js` bundled) |
| `drive-ping.mjs` | full `!ping` round-trip asserted in the rendered frontend |
| `drive-chatto.mjs` | frontend-session audio check: joins the call as alice and FFTs in-page |
| `bob-dwell.mjs <seconds>` | joins the call as bob and stays a controlled dwell; prints CONNECTED/CLOSED wall-clock times and the observed remote participants — for participant-lifecycle behavior like empty-call auto-leave |

Test signals: generate with ffmpeg, e.g. a mono tone
(`-f lavfi -i sine=frequency=440:duration=60`) or distinct-per-channel stereo
(L=440/R=880 via `join=inputs=2:channel_layout=stereo`) — the latter is what
catches mono downmixes. A clean 439.5 Hz peak (2.93 Hz FFT bins) with the
expected RMS is a pass; both tones in both channels means mono somewhere.

Never commit `state.json` (tokens), `shots/`, or `dist/`.

Sharp edges learned the hard way:

- **`serve.mjs` reads `state.json` once at startup.** Editing the file does not
  change what the page receives — restart `serve.mjs`, or bob silently joins
  the *old* room's call and every participant check comes back empty.
- **`CreateRoom` does not make the creator a member.** Every account that will
  post or join the call needs an explicit `JoinRoom`, including the creator.
