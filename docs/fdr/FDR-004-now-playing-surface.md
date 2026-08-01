# FDR-004: Now-Playing Surface

**Status:** Active
**Last reviewed:** 2026-08-01

## Overview

The now-playing surface is the bot's face in a room: one message, edited in
place, showing what's playing and what's next, carrying reaction-based
transport controls. It exists because Chatto has no embeds, buttons, or
interactions — an edited message plus reactions is the entire interactive
vocabulary available, and DESIGN chose it over message reposting from the
start.

## Behavior

- When playback first starts in a room, the bot posts the surface message and
  seeds three reactions on it: ⏯ (pause/resume), ⏭ (skip), ⏹ (stop + clear).
- The message is edited — never reposted — as state changes: track start,
  pause/resume, queue changes, queue drained ("nothing playing…"), and a final
  "left the call" when the player ends.
- Tapping a seeded reaction triggers its action. Only *adding* a reaction
  triggers; un-reacting is how a user re-arms their own button. The bot's own
  seed reactions don't trigger anything.
- `!pause` / `!resume` commands exist as text equivalents of ⏯.
- `!play` gets an immediate "🔍 searching…" reply that is edited into the
  outcome (queued position, "starting", or the error) — fast feedback without
  a second message.

## Design Decisions

### 1. Edit in place, never repost

**Decision:** One surface message per player lifetime, updated via
`UpdateMessage`.
**Why:** Reposting on every track spams the timeline and buries conversation;
the platform design (upstream) rejected activity-feed noise for exactly this
reason. The message's identity is also what makes reaction controls
anchorable.
**Tradeoff:** The surface scrolls away as people chat; users scroll or use
text commands. A future "repost if >N messages have passed" heuristic is
possible without changing the model.

### 2. Reactions as buttons, add-only semantics

**Decision:** A reaction *add* by any other user triggers the control; removes
are ignored.
**Why:** Chatto can't remove another user's reaction, so a Discord-style
"bot resets the button" isn't possible. Add-only makes state irrelevant: the
user removes and re-adds to press again.
**Tradeoff:** Pressed buttons stay visually lit until the user un-reacts, and
reaction counts drift from "pressed state". Cosmetic.

### 3. Serialized surface writes

**Decision:** All create/edit operations on the surface flow through a
promise chain per room.
**Why:** Track transitions, pause toggles, and queue edits can race; an
out-of-order edit would leave the surface describing the wrong state
indefinitely (there is no reconciliation loop).
**Tradeoff:** A burst of state changes applies serially — invisible at chat
scale.

## Platform Constraints

- **Reactions are gemoji shortcode names**, not Unicode (`AddReaction` with
  "⏭️" is `invalid_argument: unsupported emoji`). The controls are
  `play_or_pause_button` / `next_track_button` / `stop_button`, and reaction
  change events on the realtime stream carry the same shortcodes.
- **Reaction changes ride timeline upserts** (`room_timeline_event_upsert
  .reaction_change`), not a standalone projection operation — the reducer
  extracts them there.
- **`Message.id` is the stable message event ID**, valid for `UpdateMessage`
  and `AddReaction` directly from the `CreateMessage` response.
- **No embeds, restricted CommonMark**: the surface is plain text with `#N`
  queue prefixes (ordinal `N.` renders as a list and eats the number).
- The bot cannot remove other users' reactions; decision 2 exists because of
  this.

## Related

- **FDRs:** [FDR-003](FDR-003-queue-and-sourcing.md) owns the queue this
  surface displays; [FDR-001](FDR-001-command-plane.md) owns command dispatch
  and the reducer that delivers reaction events.
- **Chatto FDRs/ADRs:** FDR-902 decision 8 (no embeds) is the constraint this
  whole design lives inside.
