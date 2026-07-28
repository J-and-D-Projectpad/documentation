# Source Tracking

Source tracking is the mechanism that makes every document's data lineage traceable across the toolchain. When a tool produces an output document, it records which input documents contributed to that output. This creates an auditable chain of provenance that the Toolchain Dashboard can visualise and that downstream tools can inspect.

## How source tracking works

Every document created by a tool that has **incoming structures** defined in its Tool Definition Document must include a `source` key in its `content`. The `source` field is an array of strings, where each string is the docPouch document ID of an input document that was used to produce the output.

### Example

A scoring tool reads two documents — a criteria set (`Rv7tMh2nWqFcYp9K`) and an alternatives set (`Bw4sKj6xNmDgTs1H`) — and produces a scoring set. The resulting document stored in docPouch would look like:

```json
{
  "setName": "Scoring for Project Alpha",
  "scoring": ["Kx8mP2qN7vRjYw4B", "Lt9nQ3rO8wSkZx5C"],
  "source": ["Rv7tMh2nWqFcYp9K", "Bw4sKj6xNmDgTs1H"]
}
```

The `source` array explicitly records that this document was derived from the criteria set `Rv7tMh2nWqFcYp9K` and the alternatives set `Bw4sKj6xNmDgTs1H`. The `scoring` array contains the IDs of the individual scoring documents this tool created as children.

## Why source tracking matters

- **Data lineage** — Any stakeholder can trace a document back to its original inputs, even across multiple tool invocations. This is critical for transparency and auditability.
- **Dashboard visualisation** — The Toolchain Dashboard uses `source` fields to build and display the actual flow of documents between tools, showing which documents fed into which results.
- **Reproducibility** — Knowing which inputs produced a given output makes it possible to re-run a tool with the same data and verify that the results match.
- **Selective invalidation** — When an upstream document is updated, its `source` references make it easy to identify all downstream documents that may need to be re-computed.

## Rules for populating the source field

1. **Mandatory for tools with incoming structures** — If a tool's TDD defines `incomingDataStructureIDs`, every output document must include a `source` array listing all input document IDs that were consumed.
2. **Not required for tools with no incoming structures** — If a tool has no incoming data (e.g., a data-entry tool that creates documents from user input only), the `source` array may be omitted or left empty.
3. **Include all direct inputs** — The `source` array should contain every document ID that the tool directly read from docPouch to produce the output. Do not include transitive inputs (those are found by following the chain recursively).
4. **Use docPouch document IDs** — The values in the `source` array are the document IDs assigned by docPouch when the input documents were created, not the tool role names or structure IDs.

## Downstream consumption

Any tool or component reading a document can inspect its `source` field to determine provenance. The Toolchain Dashboard, for example, recursively follows `source` references to reconstruct the full provenance graph and display it as a visual document flow.

## Further reading

- [Toolchain Technical Requirements](Toolchain-Technical-Requirements.md) — technical specification of the `source` field
- [Tool Runtime Data Access](Tool-Runtime-Data-Access.md) — how tools read and write documents at runtime
- [The Role of the Toolchain Dashboard](The-Role-of-the-Toolchain-Dashboard.md) — how the dashboard uses source tracking for visualisation