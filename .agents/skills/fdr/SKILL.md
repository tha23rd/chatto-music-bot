---
name: "fdr"
description: "Keep track of the music bot's features as Feature Decision Records (FDRs) — one structured document per feature capturing behavior, design decisions, and rationale."
---

# Feature Decision Records (FDRs)

Manage this bot's features as structured markdown documents in `docs/fdr/`. Each
FDR captures what a feature does from a user perspective **and** the design
decisions that shaped it, with rationale.

Ported from the Chatto repo's `fdr` skill, adapted for a client rather than a
server.

## What an FDR Is

An FDR is a single source of truth for one feature. It answers:

- **What** does the feature do, behaviorally? (no implementation details)
- **Why** is it built this way? (the design decisions, with rationale)
- **Where** does it fit? (related ADRs, related FDRs, Chatto capabilities it depends on)

FDRs sit alongside [ADRs](../adr/INDEX.md). The split:

- **ADRs** are about **architectural decisions** — cross-cutting choices like
  "the voice plane runs as a separate process". Often immutable once decided.
- **FDRs** are about **features** — what they do and the design decisions
  specific to that feature. Updated as the feature evolves.

A single feature may cite several ADRs; a single ADR may underpin several FDRs.

## What an FDR Is NOT

- **NOT** a code walkthrough. No function signatures, no proto field tags, no
  API schema dumps.
- **NOT** a file index. No "Key Files" tables.
- **NOT** an implementation guide. Agents can `grep` for those things.
- **NOT** a changelog. Superseded design decisions should be rewritten, not
  appended. The FDR describes the feature *today*.

If you're writing client plumbing details or LiveKit API calls into an FDR,
you're going too deep. Pull back to behavior + rationale.

## Adaptation for this repo: the platform-constraint section

Chatto FDRs have a `Permissions` section, because every server feature is gated
by RBAC. This bot has no permissions of its own — it is a client. Replace that
section with **Platform Constraints**: which Chatto or LiveKit behaviors the
feature leans on, and what breaks if they change.

This matters more than it sounds. The bot is pinned to a moving fork, and
several of its mechanisms are load-bearing in non-obvious ways — the sliding
token TTL, the 24h realtime cursor expiry, mandatory voice E2EE, and the absence
of embeds. When a feature depends on one of those, say so in the FDR so a future
Chatto upgrade has something to grep for.

Prefer citing `ServerDiscoveryService.GetServer` protocol capabilities over
server version numbers.

## Directory Structure

```
docs/fdr/
├── INDEX.md                          # Index with TOC (read this first)
├── FDR-001-now-playing-message.md    # Individual FDR
└── ...
```

## File Naming

```
FDR-{NNN}-{kebab-case-slug}.md
```

- `NNN`: Zero-padded three-digit number, sequential
- Slug: Short kebab-case summary (not the full title)

## FDR Template

```markdown
# FDR-{NNN}: {Feature Name}

**Status:** Active
**Last reviewed:** {YYYY-MM-DD}

## Overview

One paragraph: what the feature is, who uses it, and why it exists.

## Behavior

Bullet points describing user-visible behavior. No implementation details.

## Design Decisions

Numbered list. Each entry calls out a non-obvious choice and *why*.

### 1. {Short decision title}

**Decision:** What we chose.
**Why:** The reasoning. Cite an ADR if there is one.
**Tradeoff:** What this costs us.

## Platform Constraints

Which Chatto or LiveKit behaviors this feature depends on, and what breaks if
they change. Cite protocol capabilities rather than server versions.

## Related

- **ADRs:** ...
- **FDRs:** ...
- **Chatto FDRs/ADRs:** cite upstream documents by number where relevant.
```

## Likely first FDRs

- Now-playing message (the edited-in-place surface, and why not repost)
- Reaction transport controls
- Command parsing (prefix vs. mention)
- Queue semantics and persistence across restarts
