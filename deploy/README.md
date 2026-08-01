# Deploying the bot next to a Chatto server

The bot ships as a single container (`ghcr.io/tha23rd/chatto-music-bot`),
built by CI on every push to `main`. It needs exactly two things: network
reach to the Chatto server, and a bearer token for its own user account.
**Run exactly one instance.**

## 1. Create the bot account

On the VPS, through the operator socket (no signup UI, no verification email):

```sh
# compose stack:
docker compose exec chatto chatto operator user create \
  --login musicbot --password '<strong password>' \
  --verified-email musicbot@example.invalid

# bare binary: same subcommand against your chatto.toml
chatto operator user create --login musicbot ... -c chatto.toml
```

## 2. Exchange the password for a token

```sh
curl -s http://localhost:4000/auth/login \
  -H 'content-type: application/json' \
  -d '{"login":"musicbot","password":"<password>"}' | jq -r .token
```

The token is `cht_AT…` and is equivalent to full account access. Its TTL is
sliding-on-activity, and the bot holds a WebSocket open, so it effectively
does not expire while the bot runs. Store it only in the deployment `.env`.

## 3. Add the bot to rooms

Add `musicbot` as a member of each room it should serve, from the Chatto UI.
By default the bot operates in every room it is a member of — membership *is*
the access control. (`MUSIC_BOT_ROOM_IDS` exists as an explicit override.)

## 4. Run it

Merge [`compose.snippet.yml`](compose.snippet.yml) into the stack's
`compose.yml`, put the token in the stack's `.env`:

```
CHATTO_TOKEN=cht_AT…
```

then:

```sh
docker compose up -d music-bot
docker compose logs -f music-bot   # expect: authenticated → realtime caught up; live
```

Sanity check: type `!ping` in a room the bot is a member of; it answers `pong`.

## Operational notes

- **Logs are PII-free by design** — user/room/event IDs only, never message
  bodies or display names. Safe to ship to a log collector.
- The `/data` volume holds the realtime resume cursor. Losing it is harmless
  (the bot falls back to a fresh reset); keeping it makes restarts seamless.
- A rejected token is the only fatal error: the process exits non-zero and
  Docker's restart backoff makes the failure visible in `docker compose ps`
  rather than silent. Re-issue the token (step 2) to recover.
- Upgrades: `docker compose pull music-bot && docker compose up -d music-bot`.
  Commands sent during the restart window get no reply, by design (FDR-001).
