# Tool Runtime Data Access

Once a tool has been registered in the toolchain via the Dashboard and its Tool Definition Document (TDD) is stored in docPouch, the tool needs to find and use its configuration at runtime. This page describes how a tool discovers its TDD and accesses the data it needs.

## Discovering the Tool Definition Document

When a tool starts, it must locate its own TDD in docPouch. The TDD contains the `assignments` map that binds the tool's manifest roles to concrete data structures, as well as the `incomingDataStructureIDs` and `outgoingDataStructureIDs` arrays that tell the tool which structures to read from and write to.

A tool discovers its TDD by querying docPouch for documents of type `0`, subType `0` (the reserved class for Tool Definition Documents) and identifying the one whose `url` field matches its own URL. The general approach is:

1. Authenticate with the docPouch server (via OIDC or an API key).
2. List all documents with type `0`, subType `0` using the docPouch document listing endpoint.
3. Find the document whose `content.url` matches the tool's own public URL.
4. Read and parse the TDD content.

Alternatively, a tool can be deployed with its TDD's document ID as a configuration parameter, avoiding the lookup step entirely.

## Reading incoming data

With the TDD in hand, the tool reads documents whose structure matches one of the IDs in `incomingDataStructureIDs`. The steps are:

1. From the TDD's `assignments`, determine which role corresponds to which `(structureId, type, subType)`.
2. Query docPouch for documents of the relevant `type` and `subType`.
3. Optionally filter by the `source` field to find documents that were produced by specific upstream tools.
4. Process the documents according to the tool's logic.

### Full-document access

When a tool needs an entire document, it reads it directly from docPouch using the structure ID from the TDD. This is the most common pattern: the tool requests all documents of a given type and subType, then processes each one in full.

### Partial data access via Data Import Templates (DIT)

Not every tool needs a complete document. A scoring tool, for example, might only need the `name` field from a criteria set, or a SWOT tool might import just the labels from a PESTLE report. For these cases, the Dashboard defines **Data Import Templates** (DITs) that specify how to extract partial data from an incoming structure.

A DIT is a docPouch document of type `0`, subType `1` that is linked to a specific tool via its `toolID` field. Its `structures` array contains one entry per incoming structure, each with:

- `incomingStructureId` — the structure ID the template extracts data from
- `templateName` — a human-readable label for this import option
- `importString` — a pattern that combines static text with references to structure field keys in brackets (e.g., `[name] (2026/2)`)

At runtime, a tool looks up its DITs by querying docPouch for documents of type `0`, subType `1` whose `toolID` matches its own TDD document ID. For each incoming structure, the tool can then resolve the import string by replacing bracketed references with the corresponding field values from the source document.

If no DIT exists for a tool, the tool cannot perform partial imports and must work with full documents only. See [The Role of the Toolchain Dashboard](The-Role-of-the-Toolchain-Dashboard.md) for how DITs are created and managed.

## Writing outgoing data

When a tool produces output, it writes documents back to docPouch using the structures identified in `outgoingDataStructureIDs`:

1. Determine the correct `type` and `subType` from the TDD's `assignments` for the role being written.
2. Create a new document in docPouch with the appropriate type, subType, and content.
3. Include a `source` array in the document content listing the document IDs that were used as input for this output. This enables downstream tools and the dashboard to trace the data lineage.

## Handling a missing TDD

If a tool cannot find its TDD in docPouch, it has no way to determine which structures to read or write. In this case, the tool should:

- Display a clear error message indicating that the tool is not yet registered in the toolchain.
- Advise the user to contact an administrator to register the tool via the Dashboard.
- Refuse to proceed with any data operations that depend on the TDD's structure mappings.

This guard ensures that tools never operate on incorrect or unmapped data structures.

## Authentication for tools

Individual tools authenticate with docPouch using the same mechanisms that the Dashboard uses:

- **OIDC (Authorization Code Flow with PKCE)** — for tools with a user interface, where the user's identity determines access.
- **API key** — for headless or server-side tools that need to access docPouch without an interactive user session.

The authentication method depends on the tool's deployment context and whether it acts on behalf of a specific user or as a service account.

## Further reading

- [Toolchain Technical Requirements](Toolchain-Technical-Requirements.md) — TDD and assignments format
- [Source Tracking](Source-Tracking.md) — how the `source` field enables data lineage