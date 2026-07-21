# Architecture Context

## Stack

| Layer          | Technology                        | Role                                             |
| -------------- | ---------------------------------- | ------------------------------------------------- |
| Framework      | Next.js + TypeScript               | App shell, routing, API routes                    |
| Tree rendering | family-chart (D3-based)            | Client-side interactive genealogy chart           |
| Database       | Neon (serverless Postgres)         | Canonical relational store                        |
| ORM            | Drizzle                            | Schema, queries, migrations                        |
| Auth           | TBD                                | Contributor accounts, review roles                |

## System Boundaries

- `app/` — routes, pages, API route handlers
- `lib/db/` — schema, queries, recursive CTE helpers for
  subtree/ancestor lookups
- `lib/family-chart-adapter/` — converts normalized DB rows into
  the family-chart `{ id, data, rels }` array shape for a given
  bounded subtree
- `context/` — living specs for this project (this file and its
  siblings)

## Storage Model

- **Database (Neon Postgres)**: normalized relational tables,
  defined in `lib/db/schema.ts` (Drizzle). Current unit: `persons`
  only. Planned but not yet built: `submissions` (pending
  contributions), `revisions` (audit log of accepted changes),
  `sources` — deferred until the read-only tree works end to end.
- No blob/file storage needed yet (no avatars/media planned)

## Data Model

- **`persons`** (`lib/db/schema.ts`): `id` (text PK, matches
  family-chart's `Datum.id`), `firstName`, `knownAs` (optional
  kunya/alt-name), `gender`, `fatherId` and `motherId` (both
  nullable, self-referencing FKs), `isPlaceholder` (bool — true for
  a bah/wife node that is only a label from the source, not a
  documented person), `eraNote` (fuzzy — not a real date), `notes`,
  `sourceNote`, `disputed`.
- No separate `unions` table — a father+wife grouping (bah) is
  fully derivable from persons sharing the same `fatherId` +
  `motherId`, so two nullable self-referencing FKs on `persons` are
  sufficient. (Earlier draft of this doc proposed a dedicated
  `unions` table; simplified since it added no capability we
  needed.)
- Children link to exactly one father (patrilineal single-parent
  tree). `motherId` stays null unless the source material actually
  records a bah/wife label at that fork — never fabricated for
  schema uniformity.
- **Client-facing shape**: the API assembles a bounded subtree
  (focal person ± N generations) into the family-chart array
  format on request — the full dataset is never shipped to the
  client at once. (Not yet implemented — the `/tree` page still
  reads a hardcoded array in `components/family-tree.tsx`.)

## Auth and Access Model

- Provider: TBD (open question)
- Roles needed at minimum: visitor (read-only), contributor
  (submit), reviewer (approve/reject)

## Invariants

1. A person has at most one father — the tree is strictly
   patrilineal, no merging of independent lines.
2. Wife/bah nodes are only created when source material provides a
   label — never fabricated just to keep the schema uniform.
3. The public/canonical tree only reflects reviewed and approved
   data; pending submissions are never shown as canonical.
4. The full dataset is never sent to the client in one response —
   all tree data fetches are bounded to a subtree window.
5. Every person or union carries, or can carry, a source reference;
   disputed entries are flagged, not deleted.
