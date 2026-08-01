# chatto-music-bot

A music bot for [Chatto](https://github.com/chattocorp/chatto) — joins a room's
voice call, plays queued audio, and exposes transport controls through ordinary
chat messages and reactions.

**Status: design only.** No runtime code yet. The implementation language is
deliberately undecided; see [SPIKE-001](docs/SPIKE-001-livekit-e2ee.md).

## Why this repo exists separately

Chatto has no bot system. There are no bot accounts on `main`, no slash
commands, and no rich embeds — so this is built as an ordinary API client
rather than as a plugin to something.

It lives outside the Chatto server repo because:

- **Replica count.** Chatto is designed to run multiple replicas with no
  single-writer assumptions. A voice bot is a singleton per call — several
  replicas cannot all publish audio into one LiveKit room. Embedding it would
  mean adding leader election for a feature that should not need it.
- **Runtime mismatch.** The Chatto server is a single static Go binary with an
  embedded frontend. This needs `ffmpeg`, `yt-dlp`, and possibly a separate
  runtime for LiveKit E2EE.
- **Licensing.** The Chatto server is AGPL-3.0-or-later. Bundling media-download
  tooling into a published server image is not a boundary worth crossing.
- **Operations.** Restarting the bot should not restart chat.

## Documents

| Document | Purpose |
|---|---|
| [AGENTS.md](AGENTS.md) | Repo-wide rules for agents (`CLAUDE.md` symlinks here) |
| [docs/FINDINGS.md](docs/FINDINGS.md) | What Chatto's API actually supports today, with evidence |
| [docs/DESIGN.md](docs/DESIGN.md) | Target architecture and build order |
| [docs/SPIKE-001-livekit-e2ee.md](docs/SPIKE-001-livekit-e2ee.md) | The blocking unknown; decides the language |
| [deploy/compose.snippet.yml](deploy/compose.snippet.yml) | Service definition to merge into a Chatto stack |

Workflow skills live in `.agents/skills/`, with `.claude/skills` symlinked there
to mirror the Chatto repo: `adr`, `fdr`, and `music-bot-live-verify` — the last
of which is the harness for SPIKE-001.

## Quick orientation

The bot is a normal Chatto user account holding a bearer token. It:

1. Holds a realtime WebSocket open and reduces the projection stream to spot
   commands in room timelines.
2. Answers with `MessageService.CreateMessage`, and keeps a single
   "now playing" message current with `UpdateMessage`.
3. Joins voice with `VoiceCallService.JoinCall` + `GetCallToken`, then publishes
   an Opus track to LiveKit.

Step 3 is gated on an unresolved question about LiveKit end-to-end encryption.
Read [SPIKE-001](docs/SPIKE-001-livekit-e2ee.md) before writing any code.

## License

Apache-2.0. This matches the license Chatto uses for its integration surfaces,
including the generated `@chatto/api-types` clients this bot is intended to
consume.
