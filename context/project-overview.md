# Issa Clan Tree (ciise-tree)

## Overview

A Next.js web application presenting the abtirsimo (patrilineal
genealogy) of the Issa (Ciise) Somali clan as an interactive family
tree, compiled from oral and written genealogical records and
extended over time through community contribution.

## Goals

1. Make the Issa clan's father-line genealogy explorable as an
   interactive tree, not a flat list or static book scan.
2. Preserve provenance — every entry traceable to a source, with
   disputed claims flagged rather than silently overwritten.
3. Allow community members to contribute additions and corrections
   without compromising the integrity of the canonical tree.

## Core User Flow

1. Visitor lands on the tree, centered on a default focal ancestor
   (or a search entry point).
2. Visitor searches for a name or navigates by expanding/collapsing
   ancestors and descendants.
3. Visitor opens a person's node to see details (name, bah/lineage
   note, era, sources, notes).
4. Registered contributor submits an addition or correction (new
   child, new bah label, source note).
5. A reviewer approves or rejects the submission before it becomes
   part of the canonical tree.

## Features

### Tree Exploration

- Interactive genealogy chart rendered client-side (family-chart)
- Expand/collapse navigation, with bounded/incremental loading of
  subtrees rather than the full dataset up front
- Search by name

### Person Detail

- Name, gender, generation/era estimate
- Optional bah/lineage annotation on the maternal side (freeform
  label, not a fully traced person)
- Notes and sources
- Disputed flag/visual indicator

### Contribution

- Authenticated users submit additions/edits
- Submissions held as pending until reviewed
- Revision history for accepted changes

## Scope

### In Scope

- Patrilineal chain (father → children) as the tree backbone
- Optional wife/bah placeholder nodes, created only where source
  material records something at that fork
- Community submission + review workflow
- Source/citation and dispute tracking per person

### Out of Scope

- Full bilateral genealogy (tracing the mother's own ancestor
  chain) — bah is a label, not a linked lineage
- Real-time collaborative editing
- Automated fact-checking or genealogical inference

## Success Criteria

1. A visitor can find any documented person by name and see their
   full ancestor chain up to the clan founder.
2. A contributor can submit a new person or edit, and it does not
   appear in the public tree until approved.
3. Every displayed bah label traces back to a recorded source
   rather than being inferred.
