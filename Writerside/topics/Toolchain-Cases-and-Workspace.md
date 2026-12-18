# Toolchain Cases and the Workspace

The Toolchain Dashboard is organised around **cases**. A case is a named unit of work — for example the "PawCam"
case study — that bundles one toolchain instance: which tools are placed, how they are connected, which data-flow
mappings and Data Import Templates apply, and which documents the work has consumed so far. Everything an
administrator or student builds in the Dashboard belongs to exactly one case.

## The case document (type 98 / subType 0)

A case is persisted as a docPouch document of type `98`, subType `0` with the following content:

| Field | Purpose |
|-------|---------|
| `name` | Case name (e.g. "PawCam") |
| `description` | Human-readable description |
| `toolchain` | The toolchain instance (see below) |

The `toolchain` object holds the workspace state:

| Key | Purpose |
|-----|---------|
| `placedTools` | Tool instances placed on the canvas, each with a unique `instanceId` |
| `connections` | Links between instances (by `instanceId`) |
| `dataFlow` | Data-flow mappings per connection |
| `documentsUsed` | Which documents each placed instance has consumed |
| `dits` | Data Import Templates defined in the Dashboard (see below) |

Persistence is two-fold: the Dashboard auto-saves the workspace to the browser's local storage, and saving a case
writes (and continuously updates) the case document in docPouch so that the toolchain survives a browser refresh and
is visible to other components. When a tool is opened from the workspace, the case context is passed via query
parameters (`?case=<caseDocId>&instance=<instanceId>`), so the tool operates within the case's scope.

## The workspace

In the workspace, tools are placed on a canvas and connected to form a chain:

- Each placed tool is an **instance**; the same tool can be placed more than once (e.g. two Scoring instances for
  different decisions), and each instance keeps its own document scope.
- Connections are drawn between instances; the chain order is computed **topologically** from the connections, so
  any graph of linked tools is ordered correctly.
- **Run** builds a run plan: for every connection it resolves the upstream tool's role assignment and lists the
  documents available as input. The run plan is an overview and validation aid — **data is not moved automatically**;
  users work with the tools and their documents directly.

## Data-flow mappings

For each connection, the data-flow editor defines **which fields of the source document flow into which target
field**:

1. The editor lists the source structures and their fields as checkboxes (concrete field names from the docPouch
   structure).
2. The administrator ticks the fields to import and chooses the target field.
3. A mapping can be marked as **forwarded**, so the imported data keeps flowing further down the chain.

A mapping is stored per connection with its source structure, the `source → target` field assignments, and the
`forwarded` flag. These mappings drive the Dashboard's trace, lineage, and report views — they are the
Dashboard-internal representation of "what flows where".

## Data Import Templates in the Dashboard

Reusable **Data Import Templates (DITs)** avoid rebuilding the same field mapping for every connection. In the
Dashboard a DIT is defined as:

```json
{
  "name": "SWOT factors from PESTEL",
  "sourceTool": "PESTEL",
  "sourceStructure": "PESTLE Stakeholder Input",
  "sourceType": 11,
  "sourceSubType": 1,
  "targetTool": "SWOT",
  "mappings": [
    { "source": "political", "target": "opportunities" },
    { "source": "economic", "target": "opportunities" }
  ]
}
```

Applying a DIT to a matching connection (same source and target tool) creates the data-flow mappings directly.
DITs are stored with the toolchain case. When a DIT is saved, the Dashboard additionally materialises it as
Data Import Template (0/1) and Data Import String (0/2) documents in docPouch; note the
[known deviation](The-Role-of-the-Toolchain-Dashboard.md) regarding the import-string syntax of these materialised
documents.

## Traceability

The Dashboard records which documents each placed instance has consumed and reconstructs the **actual** document
flow from the `sourceDocs` provenance chains of the documents themselves (see
[Source Tracking](Source-Tracking.md)). The **declared** flow — the Documents Flow Recommendations of type `0/3` —
is compared against the actual flow, and discrepancies are highlighted. This gives administrators both the planned
and the real data paths for every case.

## Further reading

- [The Role of the Toolchain Dashboard](The-Role-of-the-Toolchain-Dashboard.md) — registration, structures, and the reserved document classes
- [Tool Runtime Data Access](Tool-Runtime-Data-Access.md) — how tools read and write documents at runtime
- [Source Tracking](Source-Tracking.md) — how provenance enables the actual-flow view
