# Source Tracking

Source tracking is the mechanism that makes every document's data lineage traceable across the toolchain. When a tool produces an output document, it records which input documents contributed to that output. This creates an auditable chain of provenance that the Toolchain Dashboard can visualise and that downstream tools can inspect.

## How source tracking works

Every document created by a tool that has **incoming structures** defined in its Tool Definition Document must include two keys in its `content`:

| Key             | Type   | Purpose                                                                                       |
|-----------------|--------|-----------------------------------------------------------------------------------------------|
| `sourceDocs`    | array  | One entry per input document that was imported to produce this output.                        |
| `inheritedData` | object | Tool-specific data carried over from the inputs. The key is mandatory; write `{}` if the tool has nothing to carry over. |

Both keys must also be declared in the main role of the tool's [manifest](Toolchain-Technical-Requirements.md#provenance-fields).

### Structure of a `sourceDocs` entry

| Field        | Type   | Required | Meaning                                                                 |
|--------------|--------|----------|-------------------------------------------------------------------------|
| `docId`      | string | yes      | docPouch ID of the input document                                       |
| `tool`       | string | yes      | Name of the tool that produced the input document                       |
| `structure`  | string | no       | Name or ID of the input document's data structure                       |
| `importedAt` | string | yes      | Time of the import (ISO 8601)                                           |
| `fields`     | object | no       | The mapped fields as imported, keyed by the target field of this tool   |

### Example

A scoring tool imports the strategies of a TOWS document (`Rv7tMh2nWqFcYp9K`) as alternatives and the values of a Vision-Mission-Values document (`Bw4sKj6xNmDgTs1H`) as criteria. The resulting document stored in docPouch would look like:

```json
{
  "title": "Scoring – Mosterei Hügli",
  "alternatives": ["Apple spritz for gastronomy", "Online subscription"],
  "criteria": ["Regionality", "Fairness"],
  "sourceDocs": [
    {
      "docId": "Rv7tMh2nWqFcYp9K",
      "tool": "TOWS",
      "structure": "tows",
      "importedAt": "2026-10-20T18:40:00.000Z",
      "fields": { "alternatives": ["Apple spritz for gastronomy", "Online subscription"] }
    },
    {
      "docId": "Bw4sKj6xNmDgTs1H",
      "tool": "Vision-Mission-Values",
      "structure": "normativeCore",
      "importedAt": "2026-10-20T18:41:00.000Z",
      "fields": { "criteria": ["Regionality", "Fairness"] }
    }
  ],
  "inheritedData": {}
}
```

The `sourceDocs` array explicitly records that this document was derived from the TOWS document `Rv7tMh2nWqFcYp9K` and the Vision-Mission-Values document `Bw4sKj6xNmDgTs1H`, and which of their content ended up in which field.

### Item-level provenance (optional)

When imported values are objects (e.g. single SWOT factors), a tool may additionally tag each item with its origin:

```json
{ "factorText": "Strong regional brand", "_from": { "docId": "Rv7tMh2nWqFcYp9K", "field": "strengths", "id": "f3" } }
```

## Why source tracking matters

- **Data lineage** — Any stakeholder can trace a document back to its original inputs, even across multiple tool invocations. This is critical for transparency and auditability.
- **Dashboard visualisation** — The Toolchain Dashboard uses the `sourceDocs` fields to build and display the actual flow of documents between tools, showing which documents fed into which results.
- **Reproducibility** — Knowing which inputs produced a given output makes it possible to re-run a tool with the same data and verify that the results match.
- **Selective invalidation** — When an upstream document is updated, its references in `sourceDocs` make it easy to identify all downstream documents that may need to be re-computed.

## Rules for populating the provenance fields

1. **Mandatory for tools with incoming structures** — If a tool's TDD defines `incomingDataStructureIDs`, every output document must include a `sourceDocs` array with one entry per input document that was consumed.
2. **Not required for tools with no incoming structures** — If a tool has no incoming data (e.g., a data-entry tool that creates documents from user input only), `sourceDocs` may be left empty (`[]`).
3. **Include all direct inputs** — `sourceDocs` should contain every document the tool directly read from docPouch to produce the output. Do not include transitive inputs (those are found by following the chain recursively).
4. **Use docPouch document IDs** — `docId` is the document ID assigned by docPouch when the input document was created, not the tool role name or structure ID.
5. **Always write both keys** — Write `inheritedData` as `{}` if the tool has nothing to carry over, so that every document has the same shape.

## Downstream consumption

Any tool or component reading a document can inspect its `sourceDocs` field to determine provenance. The Toolchain Dashboard, for example, recursively follows the `docId` references to reconstruct the full provenance graph and display it as a visual document flow.

## Further reading

- [Toolchain Technical Requirements](Toolchain-Technical-Requirements.md) — manifest declaration of the provenance fields
- [Tool Runtime Data Access](Tool-Runtime-Data-Access.md) — how tools read and write documents at runtime
- [The Role of the Toolchain Dashboard](The-Role-of-the-Toolchain-Dashboard.md) — how the dashboard uses source tracking for visualisation
