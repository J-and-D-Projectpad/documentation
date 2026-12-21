# Toolchain Technical Requirements

## Selection of Backend Server
Currently, toolchains expect the underlying backend server to be [docPouch](https://github.com/BFH-JTF/doc-pouch).  
Hence, all database formats supported by docPouch can be used for a toolchain. 
Please contact the author of docPouch if database formats beyond the currently supported ones are needed.
## Tool Manifest

To become a part of a toolchain, a tool must provide structured information concerning its necessary data structure.
This information is provided in a file named `manifest.json`.

`manifest.json` is a metadata file that the Toolchain Dashboard (TCB) fetches from a tool's URL to pre-fill tool
configuration.
The manifest must be located at: `[TOOL-URL]/manifest.json.`
The manifest can be generated dynamically by the tool or be provided as static file.

### Manifest Core Structure

| Field       | Type          | Purpose                                           |
|-------------|---------------|---------------------------------------------------|
| tool        | string        | Display name                                      |
| version     | string        | Tool version                                      |
| description | string        | Tool description — provide at tool level **or** per role; at least one of the two is required so TTM can pre-fill a description |
| icon        | string        | Base64-encoded icon (max 40KB, 256px longest side)|
| roles       | array[object] | List of role definitions (see Manifest Role Structure below) |

Core field types are: `string`, `number`, `boolean`, `array`, `object`. The schema additionally accepts the
TTM alias types `text`, `integer`, `float`, `double`, `bool`, `list`, `struct`, `document` and `record`,
which TTM normalises to the core types.

The complete JSON Schema for manifests is maintained in the repository
[toolchain-manifest](https://github.com/J-and-D-Projectpad/toolchain-manifest) (`schema/toolchain-manifest.schema.json`).
Tool authors can validate their manifest there with `npm run validate`.

> **Normative reference:** the JSON Schema is the single source of truth for the manifest *format*. This page
> describes the semantics and conventions around it and deliberately does not restate field definitions.
> If documentation and schema ever diverge, the schema and the TTM implementation are authoritative.

### Manifest Role Structure

A role is a functionality within a tool linked to a document structure.

```
{
  "key": "criteriaSet",           // unique role identifier
  "name": "Set of Criteria"       // Human-friendly label
  "description": "Container for criteria",
  "structure": [                  // optional field definitions
    { 
        "key": "title", 
        "type": "string" 
    },
    { 
        "key": "weight", 
        "type": "number" 
    },
    { 
        "key": "set", 
        "type": "object", 
        "reference": "criteriaSet" 
    }
  ]
}
```

Optional field and role properties:

- `items` – element type of an `array` field, or the key of another role (e.g. `"items": "corporateValue"`)
- `reference` – key of another role that an `object` field points to
- `direction` (on a role) – `provides` (default), `consumes` or `both`; describes the role's place in the data flow
  (see `PORTS.md` in [toolchain-manifest](https://github.com/J-and-D-Projectpad/toolchain-manifest))

### Provenance Fields

The main role of every tool (the role describing the tool's main output document) must declare the two provenance
fields as its last fields:

```
{ "key": "sourceDocs", "display": "Source Documents (data-flow inputs)", "type": "array" },
{ "key": "inheritedData", "display": "Inherited Data (origin doc IDs)", "type": "object" }
```

At runtime the tool fills these fields as described in [Source Tracking](Source-Tracking.md).
Because all tools share these two fields, they are ignored when the Dashboard compares manifests to suggest
connections between tools.

### Connections Between Tools

Which output of one tool becomes the input of another is **defined manually by the user** for each connection
(see Data Import Templates in [The Role of the Toolchain Dashboard](The-Role-of-the-Toolchain-Dashboard.md)).
There are no fixed connections between tools, so new tools can be added to the toolchain at any time.
The only exception is **SWOT → TOWS**, because both tools work on the same factors.

The Dashboard compares the manifests of all registered tools and **suggests** possible connections. These suggestions
are recalculated whenever the manifests are loaded and are only hints; the user can connect any two tools.

### Manifest Requirements

- The tool offering the manifest, must return `Access-Control-Allow-Origin: *` headers
  (see the deployment note below).
- The manifest allows tool authors to publish metadata that autopopulates the Toolchain Dashboard's registration
  form when an administrator adds the tool to their toolchain.
- Manifest authors can use either `key` OR `name` for roles and fields – the Dashboard treats them as equivalent. Same with
  `display`/`displayName` for field labels. The first non-empty value wins.
  These examples are all equivalenty:

```
{ "key": "title", "display": "Title" }
{ "key": "title", "displayName": "Title" }
{ "name": "title", "display": "Title" }
{ "name": "title", "displayName": "Title" }
```

This provides backwards compatibility – if an older manifest uses `name` instead of `key`, it still works.

> **Deployment note (CORS in practice):** In the reference deployment the Dashboard and all tools are served from the
> same origin under a shared `/tc/` mount (`/tc/Dashboard/`, `/tc/<Tool>/`). Same-origin manifest requests need no CORS
> headers at all. The `Access-Control-Allow-Origin` requirement above applies whenever the Dashboard runs on a
> different origin than the tool it registers.

## Tool Definition Document (TDD)

Tool Definition Documents map the roles needed by a toolchain tool with types and subtypes available on the docPouch
server. One document is used to define one tool using the following fields:

- `name` (string) - Tool name
- `description` (string) - Tool description
- `url` (string) - Tool URL
- `responsible` (string) - Responsible person
- `icon` (string) - Icon identifier
- `incomingDataStructureIDs` (array of strings) - IDs of input data structures
- `outgoingDataStructureIDs` (array of strings) - IDs of output data structures
- `assignments` (object) - Configuration assignments

Note: `incomingDataStructureIDs` does not include a tool loading its own files.  
It exclusively indicates incoming data structures **not** generated by the tool itself, while `outgoingDataStructureIDs`
exclusively indicates data structures generated by the tool. 

### Assignments
Assignments are filled by the Dashboard upon registration of the tool in the tool pool. They map a tool role used by the tool internally to a structureID, type, and subtype within the toolchain, thereby enabling the tool to identify the structures and documents needed to operate.
Example:
```
{ 
    "criteriaSet": { 
        "structureId": "7M26U5PmUuqZO8Qv", 
        "type": 1, 
        "subType": 0 
    }, 
    "criterion": { 
        "structureId": "yn9RamcNfp8KW1kJ", 
        "type": 1, 
        "subType": 1 
    }, 
    "alternativesSet": { 
        "structureId": "iqS9SSjzW1IHH7dL", 
        "type": 1, 
        "subType": 2 
    }, 
    "alternative": { 
        "structureId": "pVI68NNmy2zGJdJS", 
        "type": 1, 
        "subType": 3 
    }, 
    "scoringSet": { 
        "structureId": "dB0cmoT6RtgNT7Mx", 
        "type": 1, 
        "subType": 4 
    }, 
    "scoring": { 
        "structureId": "EBHE9hAAYL8cE1jJ", 
        "type": 1, 
        "subType": 5 
    } 
}
```

## Reserved type / subType Pairs

The toolchain reserves the following (type, subType) pairs for its own use:

| Type | SubType | Purpose |
|------|---------|---------|
| 0    | 0       | Tool Definition Document (TDD) |
| 0    | 1       | Data Import Template |
| 0    | 2       | Data Import String |
| 0    | 3       | Documents Flow Recommendation |
| 98   | 0       | Toolchain case document (Dashboard workspace, see [Toolchain Cases and the Workspace](Toolchain-Cases-and-Workspace.md)) |

All other type/subType pairs are available for tool-specific data structures. The Dashboard assigns these during role review.

## Source Tracking
All documents created by tools with incoming structures defined in their Tool Definition Document need the keys `sourceDocs` and `inheritedData` in their `content`. 
`sourceDocs` is an array with one entry (including the docPouch document ID) per document that has been used as input for this particular document. For a detailed explanation, see [Source Tracking](Source-Tracking.md).