# Tool Runtime Data Access

Once a tool has been registered in the toolchain via the Dashboard and its Tool Definition Document (TDD) is stored in docPouch, the tool needs to find and use its configuration at runtime. This page describes how a tool discovers its TDD and accesses the data it needs.

## Discovering the Tool Definition Document

When a tool starts, it must locate its own TDD in docPouch. The TDD contains the `assignments` map that binds the tool's manifest roles to concrete data structures, as well as the `incomingDataStructureIDs` and `outgoingDataStructureIDs` arrays that tell the tool which structures to read from and write to.

A tool discovers its TDD by querying docPouch for documents of type `0`, subType `0` (the reserved class for Tool Definition Documents) and identifying the one whose `url` field matches its own URL. The general approach is:

1. Authenticate with the docPouch server (via OIDC or an API key).
2. List all documents with type `0`, subType `0` using the docPouch document listing endpoint.
3. Find the document whose `content.url` matches the tool's own public URL.
4. Read and parse the TDD content.

Note that `content.url` matching is a client-side step: docPouch query and listing endpoints filter on document
metadata (ID, owner, title, type, subType, sharing flags), not on content fields. Step 3 therefore matches against
the listed documents' contents in the tool itself. The same applies to DIT discovery below.

Alternatively, a tool can be deployed with its TDD's document ID as a configuration parameter, avoiding the lookup step entirely.

## Reading incoming data

A tool may only import data from other tools' documents according to a **Data Import Template** (DIT). Without a DIT, no import is possible — this is by design, ensuring that every data flow in the toolchain is explicitly defined and controlled by an administrator.

### Data import via Data Import Templates (DIT)

A DIT is a docPouch document of type `0`, subType `1` that is linked to a specific tool via its `toolID` field. Its `structures` array contains one entry per incoming structure, each with:

- `incomingStructureId` — the structure ID the template extracts data from
- `templateName` — a human-readable label for this import option
- `importString` — a pattern that combines static text with references to structure field keys in brackets (e.g., `[name] (2026/2)`)

> **Known deviation — resolved:** the Dashboard's `saveDit()` materialised case mappings as Data Import String
> documents (0/2) whose `importString` used a *mapping* syntax (`[sourceField] => [targetField]`) that contract
> tools could not consume (toolchain-dashboard#27). This is fixed by toolchain-dashboard#29; new DITs are
> materialised as structured `fieldMappings` (below), which take normative precedence over `importString`.

### Structured data-flow mappings (`fieldMappings`) — the preferred import contract

A DIT entry (0/2 document) may carry a `fieldMappings` array instead of (or in addition to) `importString`:

```json
{
  "templateName": "PESTEL factors → SWOT",
  "incomingStructureId": "<source structure _id>",
  "fieldMappings": [
    { "source": "political", "target": "opportunities" },
    { "source": "economic", "target": "opportunities" },
    { "source": "legal", "target": "threats" }
  ]
}
```

- `source` — a (possibly dotted) path into the source document's content, e.g. `political`, `meta.owner`, or
  `opportunities[id=O1].name`; an `[id=<value>]` segment filter selects one element of an array field.
- `target` — the destination field of the importing tool. Structured values (arrays, objects, numbers) are
  carried over **unmodified** — that is the difference to the string-based grammar above.

**Normative precedence.** When an entry carries a non-empty `fieldMappings` array, it is the authoritative
import definition and `importString` is ignored. Entries without `fieldMappings` fall back to `importString`
(the value-template grammar). An entry with neither is invalid. New materialisations — and all AI-agent-driven
registrations — write `fieldMappings`; legacy documents continue to work unchanged through the fallback.

**Case binding (`caseId`, optional — defined).** A DIT may carry `content.caseId`; its value is the **`_id` of
the case document** (structure 98/0), compared exactly. A DIT without `caseId` is a *template* and applies to
every case. When a tool runs inside a case (`?case=<caseDocId>`), the resolution is:

1. Case-bound DIT entries replace template entries **per incoming structure** — a case may rewire single
   structures without touching the template for all other cases.
2. Among several DITs covering the same incoming structure, the **most recently saved** wins
   (`content.updatedAt`; the Dashboard writes it when materialising a DIT).
3. If no Case-DIT matches the active case, the templates apply; tools are encouraged to make that visible
   (e.g. a "template active" hint in the import UI).

One duty applies to **all** tools: a tool **without** a case model must **skip** DITs that carry `caseId`
entirely — a foreign case's wiring must never be applied as if it were a template. The reference
implementation of the resolution is the shared package (`selectDitEntries`); today Case-DITs are created via
scripts or the API — the Dashboard's DIT editor gains a case selector together with the case-binding rollout.

**Case-scoped source data (multi-tenant isolation).** Every outgoing document a tool writes while a case is
active carries `content.caseId` (the case document's `_id`). Source-document selection is case-scoped through
the shared package: documents stamped with a **foreign** caseId are **never** candidates — with or without an
active case; the active case's stamped documents are exact, title-agnostic candidates; documents **without**
a caseId (legacy or deliberately global data) remain reachable through the classic case-name matching, so
pre-stamp data keeps working until it is re-saved or backfilled. Without an active case, only unstamped
(global) documents are visible. Several groups can therefore share one tool deployment in parallel: their
data is separated by the case stamp, not by title conventions. Deployments migrating pre-stamp data attribute
it once with the dashboard's `stamp-case-docs` script (title matching, backed up, structural types and the
case document itself excluded).

**Path validation is mandatory at write time.** Before a DIT is materialised, every mapping is validated:
path syntax (segments match `name` or `name[<field>=<value>]`, with `*` allowed as a whole-segment wildcard),
and the first segment of both `source` and `target`
must exist in the source structure's and the target tool's field lists. Deeper segments cannot be validated
because manifest structures declare fields flatly. The Dashboard refuses to publish invalid mappings.

Reference reader logic for tools: the shared package **`@j-and-d/toolchain-helpers`**
([Toolchain-Helpers](https://github.com/J-and-D-Projectpad/Toolchain-Helpers)) —
the canonical implementation of the import contract and of the Gen-2
mapping-path core, pinned per tag
(`npm i github:J-and-D-Projectpad/Toolchain-Helpers#v2.1.0`). The Toolchain
Dashboard re-exports it on the write side (including the mandatory path
validation); every tool of the family consumes it on the read side — the
PESTEL/TOWS/TAMSAMSOM trio and the SWOT tool via re-export shims, the
remaining tools (Scoring, Ranking-Tool, Systemic Consensing, Distance from
Core Mapper, Kano) directly. The Gen-2 core resolves mapping paths with
segment filters (`factorDetails[category=strength]`) and wildcards
(`factors.*[impactType=threat]`), builds nested target objects, supports
`rename`/`single` per mapping, tags mapped list entries with their origin
(`_from`), and provides case-aware source-document selection for
multi-document flows.

At runtime, a tool follows these steps to import data:

1. From the TDD's `assignments`, determine which role corresponds to which `(structureId, type, subType)`.
2. Look up the tool's DITs by querying docPouch for documents of type `0`, subType `1`; since the query works on metadata only, match each DIT's `toolID` against the tool's own TDD document ID client-side.
3. For each incoming structure listed in the DIT, query docPouch for documents of the relevant `type` and `subType`.
4. Apply the entry's import definition with the normative precedence: if the entry carries `fieldMappings`, apply them (structured values carry over unmodified); otherwise resolve the `importString` by replacing bracketed references (e.g., `[name]`) with the corresponding field values from the source document.
5. Process the imported data according to the tool's logic.

Multiple DITs can exist for the same tool, each extracting different fields or composing different import strings.

If no DIT exists for a tool in the toolchain, the tool cannot import any data at all. See [The Role of the Toolchain Dashboard](The-Role-of-the-Toolchain-Dashboard.md) for how DITs are created and managed.

## Writing outgoing data

When a tool produces output, it writes documents back to docPouch using the structures identified in `outgoingDataStructureIDs`:

1. Determine the correct `type` and `subType` from the TDD's `assignments` for the role being written.
2. Create a new document in docPouch with the appropriate type, subType, and content.
3. Include a `sourceDocs` array (one entry per input document, with its docPouch ID) and an `inheritedData` object in the document content. This enables downstream tools and the dashboard to trace the data lineage.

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

## Standalone tools and Dashboard-embedded views

The runtime contract described on this page applies to every tool that runs as its own web application
(**standalone tool**): it discovers its TDD, resolves all role bindings from `assignments`, and imports only via
Data Import Templates.

The Dashboard additionally offers **embedded tool views** for registered tools. These are part of the Dashboard
application and follow the same placement contract — the (type, subType) position an embedded form reads and writes
is taken exclusively from the tool's `assignments` (the structure itself is resolved via the assignment's
`structureId`), and a tool without a complete assignment is refused with a hint to ask an administrator to register
it via the Dashboard's Tool Manager view. Embedded views currently have two limitations:

- Documents created through an embedded form do not yet include the `sourceDocs`/`inheritedData` provenance keys.
- Embedded views do not consume Data Import Templates; cross-tool data flow is defined and traced in the Dashboard's
  data-flow editor instead (see [Toolchain Cases and the Workspace](Toolchain-Cases-and-Workspace.md)).

The provenance and DIT contracts remain binding for standalone and third-party tools.

## Further reading

- [Toolchain Technical Requirements](Toolchain-Technical-Requirements.md) — TDD and assignments format
- [Source Tracking](Source-Tracking.md) — how the `sourceDocs` field enables data lineage
- [Toolchain Cases and the Workspace](Toolchain-Cases-and-Workspace.md) — how the Dashboard's workspace, cases, and data-flow mappings work
- [Toolchain-Helpers](https://github.com/J-and-D-Projectpad/Toolchain-Helpers) — the shared implementation of this import contract (`@j-and-d/toolchain-helpers`)