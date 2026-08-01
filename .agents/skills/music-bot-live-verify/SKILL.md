---
name: "music-bot-live-verify"
description: "Stand up a real local Chatto + LiveKit stack and verify the bot end-to-end: join a voice call, publish audio, and confirm it is audible in a browser client. Use for SPIKE-001, after changing the voice or command plane, or when asked to 'test it live' or 'run the bot'."
---

# Music Bot Live Verification

Verify the bot against a real Chatto server and a real LiveKit SFU, with a real
browser listening. This is the only check that proves the voice plane works —
nothing about E2EE frame encryption is observable from unit tests.

Adapted from the Chatto repo's `chatto-live-verify` skill. The significant
addition is **LiveKit**: the upstream skill does not start an SFU, so a stack
built from its instructions alone will fail `GetCallToken` with
`FAILED_PRECONDITION`.

Paths below are relative to a local checkout of the Chatto fork, assumed at
`~/dev/chatto`.

## When To Use

- Running [SPIKE-001](../../../docs/SPIKE-001-livekit-e2ee.md) — this skill *is*
  the spike harness.
- After any change to the voice plane or the realtime reducer.
- When asked to "test it live", "run the bot", or to demonstrate playback.

## 1. Build the bundled Chatto binary (with seeded dev users)

The bundled binary embeds the built frontend from
`cli/internal/http_server/.client`. The `bootstrap` build tag seeds dev users;
**without it there are zero users and you cannot log in**.

```sh
cd ~/dev/chatto
mise build-frontend
cd cli && mise x -- go build -tags bootstrap -o /tmp/chatto-live .
```

Seeded logins (only created on a fresh, empty data dir): `alice` = owner,
`bob` = user, password `foobar123` for both. See `cli/chatto.toml`
`[[bootstrap.users]]`.

> The frontend is baked in at compile time by `//go:embed`. Running
> `mise build-frontend` alone does **not** update a binary you built earlier —
> rebuild the Go binary too, or you will be testing the old UI.

## 2. Start LiveKit

```sh
cd ~/dev/chatto
mise dev-livekit          # downloads and runs the SFU
```

> **The SFU does not listen on 7880.** The task binds workspace-safe ports:
> HTTP on port-base + 5 (**4005** with the default base of 4000), RTC TCP on
> +6, UDP on +7. `cli/chatto.toml` still says `ws://localhost:7880`, so you
> must override the URL when starting Chatto (step 3):
> `CHATTO_LIVEKIT_URL=ws://localhost:4005`. The dev credentials in the toml
> (`devkey` / `devsecret`) do match.

Voice is only enabled when `enabled`, `url`, `api_key`, and `api_secret` are all
set (`cli/internal/config/config.go:951`). If any is missing, `JoinCall` returns
`joined=false` and `GetCallToken` fails — with no obvious error in the UI.

On macOS, `mise` cannot fetch the SFU (upstream ships Linux/Windows assets only);
`brew install livekit` first and mise will use that binary.

## 3. Run Chatto

```sh
cd ~/dev/chatto/cli

# Start fresh so bootstrap users actually seed. Do NOT delete a real dev store:
[ -d data ] && mv data data.oldbak-$RANDOM

CHATTO_WEBSERVER_URL=http://localhost:4000 \
CHATTO_LIVEKIT_URL=ws://localhost:4005 /tmp/chatto-live run -c chatto.toml \
  > /tmp/chatto-live.log 2>&1 &
# Wait for: "Starting HTTP server addr=:4000 url=http://localhost:4000"
```

`CHATTO_WEBSERVER_URL` must match the port you browse, or asset URLs (avatars,
emoji, attachments) point at the wrong origin and 404.

## 4. Create the bot account and get its token

Create the account through the operator socket rather than the signup UI:

```sh
/tmp/chatto-live operator user create --login musicbot --password foobar123 \
  --verified-email musicbot@example.com -c chatto.toml
```

Then exchange the password for a bearer token:

```sh
# POST /auth/login → {"success":true,"user":{...},"token":"cht_AT…"}
```

Use `ctx_execute` with a `fetch`/`http.client` call rather than Bash — `curl` is
blocked in this environment. The `token` field is the bearer credential; it is
issued unconditionally on successful password login.

The bot must be a **member of the room** it operates in. `JoinCall`,
`GetCallToken`, and timeline hydration all require membership, and the failure
mode is `PERMISSION_DENIED`, not a helpful message.

## 5. Put a browser in the call

Use `mcp__chrome-devtools__*`. Prefer `take_snapshot` (a11y tree with `uid`s)
over screenshots for finding elements.

1. `navigate_page` to `http://localhost:4000`, log in as `alice` / `foobar123`
   (fields: "Username or Email", "Password", then "Sign In").
2. Join a normal room and invite/add `musicbot` to it.
3. Start a voice call from the room UI.

**A call must be active before `GetCallToken` will succeed.** Either the browser
starts it, or the bot's own `JoinCall` does — `JoinCall` is what makes a call
active, so the bot can bootstrap one alone if nothing else is in the room.

Grant the browser microphone permission when prompted, or the call UI will not
fully initialise.

## 6. Run the bot and verify

Start the bot against `CHATTO_URL=http://localhost:4000` and
`LIVEKIT_URL=ws://localhost:7880` with the token from step 4.

Verify, in order of how much they tell you:

- **Audio is audible and clean in the browser.** For SPIKE-001, publish a 440 Hz
  sine wave — garbled output is instantly distinguishable from correct output in
  a way that music is not.
- **The bot appears as a participant** in the call UI with its display name.
- **No E2EE errors in the console.** Check with
  `mcp__chrome-devtools__list_console_messages`. The frontend already
  pattern-matches these — see the
  `/e2ee|cryptor|encoded transform|insertable stream/i` guard at
  `apps/frontend/src/lib/state/server/voiceCall.svelte.ts:159`.

A participant that joins and appears but sounds like static means the key
provider is wired and the frame cryptor is not. That is a meaningfully different
failure from not connecting at all — record which one you got.

For the command plane, assert on the rendered DOM rather than on the bot's own
logs; the bot believing it sent a message proves nothing about delivery.

## 7. Clean up

```sh
pkill -f '^/tmp/chatto-live run' 2>/dev/null
# stop `mise dev-livekit` in its own terminal
# optionally restore a dev store you moved aside:
#   rm -rf ~/dev/chatto/cli/data && mv ~/dev/chatto/cli/data.oldbak-* ~/dev/chatto/cli/data
```

> **Anchor the pattern with `^`.** A bare `pkill -f 'chatto run'` matches the
> agent's own shell command line and kills the session (exit 144). This has
> happened; the upstream skill still carries the unanchored version.

`cli/data`, `cli/data.oldbak-*`, and `cli/internal/http_server/.client` are
gitignored runtime artifacts — never commit them.

## Notes

- Hard tool deps: Go, Node 22 + pnpm, `mise`, and whatever the bot's own runtime
  turns out to be once SPIKE-001 resolves.
- This skill verifies behavior. It does not replace the bot's own test suite.
- Screenshots, if needed for a PR, go in a gitignored scratch directory — never
  commit image binaries.
