---
name: "adr"
description: "Keep track of architectural decisions in a structured format using Architecture Decision Records (ADRs)."
---

# Architecture Decision Records (ADRs)

Manage architectural decisions as structured markdown documents in `docs/adr/`.

Ported from the Chatto repo's `adr` skill. The workflow is identical; only the
cross-reference sweep differs, because this repo has far fewer documents.

## Directory Structure

```
docs/adr/
├── INDEX.md                                  # Index with TOC (read this first)
├── ADR-001-separate-repo-from-chatto.md      # Individual ADR
└── ...
```

## Workflow

### Before doing anything

1. Read `docs/adr/INDEX.md` to see the current index of all ADRs
2. Only read individual ADR files if their content is relevant to the current task

### Creating a new ADR

1. Read `docs/adr/INDEX.md` to determine the next available number
2. Create the ADR file using the template below
3. Update `docs/adr/INDEX.md` to add the new entry to the TOC
4. **FDR sweep**: scan `docs/fdr/INDEX.md` for features whose design now relates
   to this ADR, and cite it in their `Related → ADRs` line. Citations flow
   FDR → ADR only; ADRs do not carry a `Related FDRs` section.

### Updating an ADR

1. Read `docs/adr/INDEX.md` to find the ADR
2. Read the specific ADR file
3. Make changes (typically amending the consequences or adding context)
4. Update the TOC in `docs/adr/INDEX.md` if the title changed

### Superseding an ADR

1. Create a new ADR that references the old one
2. Add a note to the old ADR's Context or Decision section pointing to the replacement
3. Update the TOC to include the new entry

## What belongs in an ADR here

This repo's architectural decisions are mostly about its relationship to Chatto
and to LiveKit. Good candidates:

- Why the bot lives outside the Chatto repo (see `README.md` — worth promoting
  to an ADR once there is an `INDEX.md`)
- The implementation language, once SPIKE-001 resolves it
- How the bot authenticates (user account vs. upstream bot accounts, #266)
- Whether to split the voice plane into a separate process

Decisions that are really *about Chatto itself* — changing its protocol, adding
bot accounts, making voice E2EE optional — belong in the Chatto fork's
`docs/adr/`, not here. Note the cross-reference in both places.

## File Naming

```
ADR-{NNN}-{kebab-case-slug}.md
```

- `NNN`: Zero-padded three-digit number, sequential
- Slug: Short kebab-case summary of the decision (not the full title)

## ADR Template

```markdown
# ADR-{NNN}: {Title}

**Date:** {YYYY-MM-DD}

## Context

What is the issue that we're seeing that is motivating this decision or change?

## Decision

What is the change that we're proposing and/or doing?

## Consequences

What becomes easier or more difficult to do because of this change?
```

## TOC Format (in INDEX.md)

Each entry in the TOC should be a markdown table row:

```markdown
| # | Decision | Date |
|---|----------|------|
| [ADR-001](ADR-001-slug.md) | Title of the decision | 2026-08-01 |
```
