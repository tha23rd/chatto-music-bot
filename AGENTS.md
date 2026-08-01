# Instructions for Agents

Read this file first. It contains repo-wide rules that should not be hidden in
path-specific guidance.

Adapted from the Chatto repo's `AGENTS.md`. Sections about NATS, JetStream,
projections, Svelte, and i18n are deliberately absent — this repo is a client,
not the server.

## Where Context Lives

- [README.md](README.md) — what this is and why it is a separate repo.
- [docs/FINDINGS.md](docs/FINDINGS.md) — what Chatto's API actually supports for
  programmatic clients, with file references. **Read before assuming any
  platform capability exists.**
- [docs/DESIGN.md](docs/DESIGN.md) — target architecture, interaction design,
  build order.
- [docs/SPIKE-001-livekit-e2ee.md](docs/SPIKE-001-livekit-e2ee.md) — the
  resolved language-deciding spike: E2EE key mapping and rtc-node sharp edges.
- [deploy/compose.snippet.yml](deploy/compose.snippet.yml) — deployment shape.
- `.agents/skills/**` — workflow skills. Use them when the task names one or
  clearly matches one.
- [tools/verify/](tools/verify/README.md) — the live-verification harness the
  `music-bot-live-verify` skill drives (browser FFT, frontend drivers).
- `docs/adr/INDEX.md`, `docs/fdr/INDEX.md` — decisions and features, once they
  exist.

The Chatto server itself is assumed checked out at `~/dev/chatto`. Cite its
files with a commit SHA when it matters; that repo moves.

## Project Status

- **TypeScript on Bun**, decided by SPIKE-001 (resolved 2026-08-01):
  `@livekit/rtc-node` publishes browser-decodable E2EE audio, so there is no
  process split and no second language.
- **All five DESIGN build-order steps are implemented and live-verified**:
  command plane (FDR-001), voice plane (FDR-002), queue + yt-dlp sourcing
  (FDR-003), and the now-playing surface with reaction controls (FDR-004).
  Remaining work: DESIGN's open questions, the startup-only room-membership
  wart, and step 6's shared-library extraction (not before a second bot).
- Generated API clients are **vendored** under `vendor/chatto-api-types`
  (Apache-2.0; see its `VENDORED.md` for the source SHA and refresh steps)
  until the fork publishes `@chatto/api-types`.
- The bot **is deployed** next to the production Chatto on the operator's VPS
  (digest-pinned image, singleton container; see `deploy/README.md`). Treat
  main as shippable.
- This bot targets a *fork* of Chatto that tracks upstream. Assume the server
  moves underneath you.

## Prime Directives

- Prefer simple, clear changes over clever abstractions.
- Add concise code documentation for public APIs and for otherwise important
  fields, functions, types, invariants, and lifecycle behavior that future
  maintainers should not have to infer from call sites.
- Keep tests and documentation up to date when changing behavior.
- Run verification that would actually catch regressions in the area touched.
- **Never claim full verification when only a partial signal was run.** Unit
  tests say nothing about whether E2EE audio decodes. Say what you actually ran.
- Never silence lint or type warnings as a routine fix. Fix the cause.
- **Never log PII.** The bot sees message content, display names, and user IDs.
  Do not log message bodies, login names, display names, email addresses, or raw
  IPs. Log room and user IDs only where genuinely needed for debugging.
- **Never log or commit the bot token.** It is equivalent to full account access
  — Chatto has no token scopes. It belongs in the environment, never in a
  config file, a log line, a test fixture, or an error message.
- Treat the LiveKit E2EE key the same way. It is per-call and short-lived, but
  it is still key material.

## Client Principles

These invert several of the Chatto server's rules; the differences are the point.

- **The bot is a singleton per voice call.** Chatto is built to run multiple
  replicas with no single-writer assumptions. This bot is the opposite — several
  replicas would each publish audio into the same LiveKit room. Do not add
  replica-safety machinery, and do not deploy more than one.
- **The realtime stream is a projection feed, not an event gateway.** Reduce
  `reset` / `room_timeline_replace` / `upsert` / `remove` into local state. A
  compacted reset is normal operation, not an error path.
- **Persist and respect the resume cursor.** Cursors expire 24h after issue.
  Handle rejection by falling back to a reset rather than crashing.
- **State interactions go through the Chatto API.** Never reach into the
  server's NATS, JetStream, or KV directly, even though the deployment makes it
  physically possible. The API boundary is the contract.
- **Voice work must be verified live.** See the `music-bot-live-verify` skill.

## Depending On Chatto

- Chatto's public API is experimental and pre-1.0. Prefer resilience over
  pinning.
- **Gate on protocol capabilities, not versions.** Use
  `ServerDiscoveryService.GetServer` protocol capabilities for feature
  discovery. Software versions are a legacy fallback only.
- Prefer `@chatto/api-types` (Apache-2.0, generated ConnectRPC + realtime TS
  clients) over hand-rolled request shapes. It is currently `private: true` in
  the Chatto repo; publishing it is tracked as a fork change.
- When a Chatto behavior is load-bearing for a feature, record it in that
  feature's FDR under **Platform Constraints**. The non-obvious ones today are:
  sliding token TTL, 24h cursor expiry, mandatory voice E2EE, the 64-room
  realtime cap, and the absence of embeds.
- If something genuinely requires a *server* change, it belongs in the Chatto
  fork, not here. Note the cross-reference in both repos.

## Documentation Updates

- Use FDRs for feature behavior/rationale and ADRs for cross-cutting decisions.
  See the `fdr` and `adr` skills.
- Update `docs/FINDINGS.md` when a survey claim turns out to be wrong or
  outdated. It carries a survey date and a Chatto SHA — refresh both.
- Record spike outcomes in the spike document itself, including negative
  results. A failed approach that is written down is worth more than one that is
  silently abandoned.

## License Metadata

- This repo is Apache-2.0, matching Chatto's license boundary for integration
  surfaces.
- Do not copy AGPL code from the Chatto server into this repo. Consuming its
  HTTP/RPC API over the network is not a derivative work; vendoring its Go
  source would be a different matter.
- Generated clients from `@chatto/api-types` are Apache-2.0 and safe to vendor
  if publishing stalls.

## Issues, Commits, And PRs

- Use Conventional Commit format for commits and PR titles, for example
  `fix(voice): ...` or `feat(commands)!: ...`. Only mark breaking changes when
  they really are breaking.
- Commit messages are imperative mood, present tense, and do not mention the
  tooling used to write them.
- PR bodies should summarize changes and link relevant FDRs, ADRs, and issues.
  Use a closing keyword such as `Closes #12.` when applicable.
- When using `gh` for multiline PR/issue bodies, write Markdown to a file and
  use `--body-file`; do not pass escaped `\n` to `--body`.
- If a GraphQL-backed `gh pr` subcommand fails on this account, fall back to
  `gh api` with REST endpoints. This is a known account-level issue that affects
  `tha23rd/chatto`.

## Testing Judgment

- Pick the lowest test layer that exercises the change, but do not stop below
  the layer where the bug could occur.
- **Frame encryption, audio format, and SFU behavior cannot be unit tested.**
  Anything touching the voice plane needs `music-bot-live-verify` with a real
  browser listening.
- The realtime reducer *can* be unit tested against recorded frame sequences,
  and should be — it is the most logic-dense part of the non-voice code.
- Command parsing is pure and cheap to test. Cover it thoroughly there rather
  than end-to-end.
