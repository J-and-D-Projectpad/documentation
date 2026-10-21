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

A tool imports data from other tools' documents in one of two ways. **Data Import Templates (DIT) are the
default.** Mappings stored in the case document are a fallback for single experiments.

### Data Import Templates (default)

A DIT is a docPouch document of type `0`, subType `1`. It belongs to exactly one tool (`toolID` = the
`_id` of that tool's TDD) and either to one case (`caseId`) or, without `caseId`, to all cases (template).

```json
{
  "toolID": "<TDD of the target tool>",
  "caseId": "<case document>",
  "name": "TAM-SAM-SOM ← Distance from Core",
  "structures": [{
    "templateName": "Market from Distance from Core",
    "incomingStructureId": "<_id of the source structure>",
    "fieldMappings": [
      { "source": "opportunities[id=O1].name", "target": "marketDefinition.marketName", "single": true }
    ],
    "importString": "",
    "importTarget": "items",
    "multiple": false
  }]
}
```

| Field | Meaning |
|-------|---------|
| `toolID` | TDD of the tool that imports |
| `caseId` | case document the DIT is for; missing = template for all cases |
| `structures[].incomingStructureId` | data structure the data comes from |
| `structures[].fieldMappings` | source → target, with paths, `rename` and `single` (see [Technical Requirements](Toolchain-Technical-Requirements.md#paths-in-mappings)) |
| `structures[].importString` | optional text pattern per source document, e.g. `[marketName] ([marketSector])`; paths are allowed |
| `structures[].importTarget` | target field for the texts of `importString` (default `items`) |
| `structures[].multiple` | `true` = read all documents of the case with this structure |

At runtime a tool:

1. reads all TDDs (type 0/0) and finds its own by its URL (or a configured document ID),
2. reads all DITs (type 0/1) with `toolID` = its TDD,
3. takes the DITs of the active case (`?case=` parameter) and, for every source structure they do not cover,
   the templates,
4. resolves type, subType and source tool of each `incomingStructureId` through the `assignments` of the
   registered TDDs,
5. shows one import button per DIT entry and, on click, reads the source document(s) and applies the field
   mappings.

Who may create DITs is controlled by docPouch (role `manager`, see [Roles and Permissions](Roles-and-Permissions.md)).
Case DITs are shared with the team's group, templates with the department.

The logic is identical in every tool: `ditImport.js` (finding the DITs) and `mappingPath.js` (applying
mappings). Nothing in it refers to a specific tool, so new tools work as soon as they are registered.

### Mappings in the case document (fallback)

The Dashboard stores the toolchain of a case in a case document (type `98`, subType `0`). Its `dataFlow` list
holds mappings per connection with the same `fieldMappings` format. A tool opened from the Dashboard
(`?case=<case document>&instance=<tool instance>`) uses these mappings **only if no DIT applies**. In the
Dashboard, the mappings of a connection can be published as a DIT for the case or as a template.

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

## Further reading

- [Toolchain Technical Requirements](Toolchain-Technical-Requirements.md) — TDD and assignments format
- [Source Tracking](Source-Tracking.md) — how the `sourceDocs` field enables data lineage