# Progress Tracker

Update this file after every meaningful implementation change.

## Current Phase

- In progress — read-only tree UI works against hardcoded data;
  DB layer scaffolded but not yet connected to a live database or
  to the UI

## Current Goal

- Get a real Neon connection wired up, then switch `/tree` from
  the hardcoded array in `components/family-tree.tsx` to reading
  from `persons` via `lib/db`

## Completed

- Data model settled: patrilineal `persons` (no separate `unions`
  table — see `architecture.md`) with placeholder bah nodes
- Rendering library chosen: family-chart (D3-based), confirmed
  working via `.setSingleParentEmptyCard(false)` and
  `setOnCardClick`
- `/tree` route built (`app/tree/page.tsx` +
  `components/family-tree.tsx`) seeded with Ciise and his six sons
  (Ceeleye, Cali "Walaal Doon", Holle, Barkhadle "Hooroone",
  Wardiiq, Wakhroon "Uurweyne")
- App shell added: `components/navbar.tsx` + root layout now a
  bounded flex column (`h-svh` body, `overflow-hidden` main) so
  family-chart's D3 zoom/pan is contained to the chart area instead
  of scrolling/zooming the whole page
- Click-to-see-lineage: clicking a card shows the full patronymic
  chain up to Ciise (walks `rels.parents[0]` client-side against
  the in-memory array), while still re-centering the tree on the
  clicked person (default family-chart behavior preserved)
- DB stack decided: Drizzle + Neon (see
  [[ciise-tree-db-stack]] in memory)
- DB layer scaffolded: `lib/db/schema.ts` (`persons` table),
  `lib/db/index.ts` (Neon HTTP client — plain module, no
  `server-only` guard per user preference), `drizzle.config.ts`,
  `lib/db/seed.ts` (seeds the same Ciise + six sons data currently
  hardcoded in the UI), npm scripts `db:generate`/`db:push`/
  `db:studio`/`db:seed`
- Decided against shipping the full dataset to the client —
  bounded/incremental subtree API instead (not yet implemented)

## In Progress

- Waiting on a real `DATABASE_URL` (Neon project) in `.env.local`
  to run `db:push` and `db:seed` and verify the schema end to end

## Next Up

1. User creates a Neon project, adds `DATABASE_URL` to
   `.env.local` (see `.env.example`)
2. Run `npm run db:push` then `npm run db:seed`
3. Build `lib/family-chart-adapter/` to read from `persons` and
   produce the family-chart array shape, swap `/tree` over to it
4. Only after that works end to end: `submissions`/`revisions`/
   `sources` tables for the community-contribution workflow

## Open Questions

- Auth provider for contributor accounts — not yet decided
- Moderation depth: solo review (you approve everything) vs
  multiple trusted reviewers with roles — not yet decided
- Node theming: family-chart card colors (currently its default
  blue/pink gender colors on a fixed dark `#212121` canvas) not
  yet aligned with the app's shadcn theme tokens — raised, not
  resolved
- Bah-label separator wording for the lineage display — currently
  a plain space between names in `lineageToRoot()`
  (`components/family-tree.tsx`); "ina" was tried and reverted

## Architecture Decisions

- **Bah modeled as a placeholder spouse node, not a text tag** —
  chosen so the chart's native parent-pair grouping visually
  clusters half-siblings by mother, matching how abtirsimo splits
  are actually understood. On a person record, `isPlaceholder: true`
  marks a bah/wife node that's a label only, not a documented
  person.
- **Bah label field is freeform text, no enforced format or
  category** — source material (oral collection) is inconsistent:
  sometimes "Bah X", sometimes a clan name (e.g. "Gadabuursi"),
  sometimes just a personal name (e.g. "Galabo"). Forcing structure
  at entry time would block legitimate contributions.
- **No separate `unions` table** — a father+wife grouping (bah) is
  fully derivable from persons sharing the same `fatherId` +
  `motherId`, so two nullable self-referencing FKs on `persons`
  are enough; simplified away from an earlier draft that proposed
  a dedicated join table.
- **Wife/mother nodes only created where the source records
  something** — `motherId` stays null otherwise; no "unknown bah"
  placeholder invented just for schema uniformity.
- **Tree data served to the client in bounded windows (focal
  person ± N generations), not as one full array** — anticipated
  scale is thousands of nodes, and family-chart takes an array per
  render, so the server must do the windowing. (Design decision
  only — not yet implemented; `/tree` still reads a hardcoded
  array.)
- **No `server-only` guard package on `lib/db/index.ts`** — user
  preference for plain, standard patterns over less-familiar
  safety-net packages; DB module is a normal server-side module
  relying on Next.js's default server/client boundary instead.

## Session Notes

- family-chart data shape (source of truth): `{ id, data: {
  gender, ...custom }, rels: { parents: [], spouses: [], children:
  [] } }` — the `persons` table maps onto this via the (not yet
  built) family-chart-adapter layer, not stored in this shape
  directly.
- family-chart click handling: `card.setOnCardClick((e: MouseEvent,
  d: TreeDatum) => { ...; card.onCardClickDefault(e, d) })` — must
  call `onCardClickDefault` explicitly inside a custom handler or
  the library's default "set as main person and recenter" behavior
  is lost.
