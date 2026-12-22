# Toolchain Ports — Data-Flow Semantics for Chaining Tools

This document defines how the Toolchain Dashboard derives which tools can be
chained, based purely on the `manifest.json` each tool already ships.

## 1. Ports

A **port** is a tool + role pair: `<tool>:<role-key>`.

- Every tool **provides** each of the roles in its manifest: the tool writes
  documents of those roles into the shared DocPouch store.
- A tool **consumes** a role when upstream documents feed one of its own roles.
  Manifests can make this explicit with the optional role field `"direction"`:

  ```json
  { "key": "towsFactor", "direction": "both", ... }
  ```

  `direction` values: `provides` (default), `consumes`, `both`. The schema
  (`toolchain-manifest.schema.json`) validates the enum; omitting it keeps
  manifests backwards-compatible with Tool Manager (TTM).

## 2. Compatibility rules (from TTM, extended)

A suggested edge `A:roleX -> B:roleY` ("roleX produced by A feeds roleY of B")
exists when the similarity score (see below) is ≥ **0.35** — the same
`SUGGESTION_THRESHOLD` the Tool Manager uses.

Formula (implementend in `scripts/chain.js`, mirroring TTM's scoring):

1. **Field-name similarity** — each field key is normalised (lowercase,
   non-alphanumerics stripped) and stemmed; identical stems score `1.0`.
   Known synonyms (e.g. `criterion`/`criteria`, `title`/`name`, `desc`/`description`,
   `set`/`collection`) are treated as equals.
2. **Field-type compatibility** — TTM's `TYPE_COMPATIBILITY` table (e.g.
   `number` also matches `score`/`amount`; `array` matches `list`/`set`).
3. **Reference boost** — a field whose `reference` (or `items`) names the other
   side's role gets `+0.3` (exact) / `+0.2` (synonym).
4. **Coverage penalty (extension beyond TTM)** — the field score is multiplied
   by `matched / max(#providerFields, #consumerFields)`. A role that only shares
   a single `title` field with another is *not* a meaningful chain edge; for TTM
   suggestions (structure picking) TTM's own unpenalised metric still applies.
5. **Name fallback** — roles with empty `structure` are matched on their
   `name`/`key` only: exact `1.0`, synonym `0.85`, token overlap `≥ 0.5` →
   `max(0.4, overlap)`.

## 3. Observed family graph (generated)

Run `node scripts/chain.js` to regenerate `tools-ports.json` (the dashboard's
initial port table) from the canonical manifests in `examples/`.

Current high-confidence edges:

```
◆ 0.67  ranker:criterion      ->  vmcv:corporateValue
◆ 0.67  ranker:criterion      ->  vmcv:valueIssue
◆ 0.67  ranker:alternative    ->  vmcv:corporateValue
◆ 0.67  ranker:alternative    ->  vmcv:valueIssue
◆ 0.57  swot:swotFactor       ->  tows:towsFactor       (SWOT -> TOWS chain)
```

The reciprocal edges (`B -> A`) score identically — the structure metric has no
directional information. Directional filtering (**A upstream of B**) adds
either:

- explicit `direction` fields in the roles, or
- ordering evidence from DocPouch: `sourceDocs` / `inheritedData` document
  links (tool B's documents referencing tool A's document IDs) prove that
  B consumes A without any manifest change.

## 4. Dashboard usage

1. Load every deployed `<tool-url>/manifest.json` (CORS-enabled since the
   manifest-middleware alignment).
2. Build the port table: `provides` from roles; `direction` if declared.
3. Offer chain edges between tools based on the matching service; show fields
   as proposed mapping plan (sourceDocs/inheritedData convention).
4. Let the operator confirm; store the chain as a DocPouch document.
