# FDR-003: Queue and Sourcing

**Status:** Active
**Last reviewed:** 2026-08-01

## Overview

The queue is how rooms actually play music: `!play <url or search terms>`
resolves a track through yt-dlp, joins the room's call if needed, and feeds a
per-room FIFO into the voice plane's playback pipeline. `!skip`, `!stop`, and
`!queue` manage it. This is DESIGN step 4 — the first feature where the bot
does its job rather than proving it could.

## Behavior

- `!play` accepts any URL yt-dlp understands, or free text (top search
  result). It replies "🔍 searching…" immediately, then edits that reply into
  the outcome — queue position, "starting", or the error. Tracks longer than
  four hours are refused; the queue caps at 50.
- Playback order is strict FIFO. When a track ends, the next starts; when the
  queue drains, the bot stays in the call silently until `!leave`.
- `!skip` drops the current track — including one still downloading. `!stop`
  additionally clears the queue. Both stay in the call.
- A failed track (dead link, region lock, source breakage) is announced and
  skipped; the queue continues.
- The queue lives in memory: a bot restart drops it, and users re-queue.
  Nothing is downloaded ahead of the track being played, and each track's
  audio file is deleted right after playback.

## Design Decisions

### 1. yt-dlp is the entire sourcing strategy

**Decision:** One resolver and one downloader — yt-dlp — for URLs, direct
media links, and search alike; output goes un-transcoded into the ffmpeg
pipeline from FDR-002.
**Why:** yt-dlp's extractor coverage *is* the feature. Bespoke per-site
handling is a maintenance treadmill the project explicitly does not want.
**Tradeoff:** When a major site breaks, playback breaks until the pinned
yt-dlp is deliberately upgraded (the fix for source breakage is always
"upgrade", never "patch around").

### 2. Download-then-play, delete after

**Decision:** Each track is fully downloaded to scratch space, played from
disk, then deleted. No streaming, no cache retention.
**Why:** Streaming couples playback health to origin throttling mid-track;
a downloaded file makes playback deterministic. Deleting immediately avoids
inventing a cache-eviction policy before there's evidence one is needed.
**Tradeoff:** A start-of-track delay (download time) and a re-download when
the same track is queued again. Both acceptable; a cache can be layered on
later without changing semantics.

### 3. Resolve at enqueue time, not play time

**Decision:** `!play` resolves metadata synchronously (title, duration,
canonical URL) and queues the resolved track; only the download is deferred.
**Why:** The user finds out *immediately* whether their query matched and
what it matched — a mis-search costs seconds, not a surprise three tracks
later. Duration limits are also enforceable before anything is queued.
**Tradeoff:** `!play` takes a couple of seconds to reply. Metadata can also
go stale in the queue, which matters little for a FIFO measured in minutes.

### 4. Skip cancels by epoch, not by process

**Decision:** `!skip`/`!stop` invalidate the current work-loop iteration via
a generation counter; an in-flight download finishes but its result is
discarded silently.
**Why:** The alternative — killing the download process — races with the
announce/play steps that follow it. The epoch makes "was this track skipped
while I wasn't looking" a single comparison at each stage boundary.
**Tradeoff:** A skipped download wastes its remaining transfer. Bounded and
invisible to users.

## Platform Constraints

- **No embeds, restricted CommonMark** (upstream decision): announcements are
  plain text, and ordinal prefixes like `1.` must be avoided in queue listings
  because the renderer eats them as list markup (`#1` is used instead). The
  richer now-playing surface is FDR-004's problem.
- **yt-dlp is pinned** (2026.07.04 standalone binary; no Python in the image).
  Its YouTube extractor currently uses Bun as its JS-challenge runtime —
  convenient because Bun is already the bot's runtime, but **deprecated by
  yt-dlp** (their issue #16766). The next yt-dlp bump likely needs Deno added
  to the image.
- **Track files transit the `/data` volume** (`cache/` subdir). Sizing is one
  track at a time per room today; a retention cache would change that.
- Sourcing failures surface yt-dlp's stderr diagnostics in bot logs — these
  are extractor errors, never user message content.

## Related

- **FDRs:** [FDR-002](FDR-002-voice-join.md) owns the call membership and
  playback pipeline this queue feeds. FDR-004 (now-playing surface) will
  replace the plain-text announcements.
- **Chatto FDRs/ADRs:** FDR-902 decision 8 ("Chatto has no embed concept")
  constrains all queue messaging.
