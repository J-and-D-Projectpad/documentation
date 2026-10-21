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
| description | string        | Tool description                                  |
| icon        | string        | Base64-encoded icon (max 40KB, 256px longest side)|
| roles       | array[object] | List of role definitions (see Manifest Role Structure below) |

Available field types are: `string`, `number`, `boolean`, `array`, `object`

The complete JSON Schema for manifests is maintained in the repository
[toolchain-manifest](https://github.com/Toolchain-Family/toolchain-manifest) (`schema/toolchain-manifest.schema.json`).
Tool authors can validate their manifest there with `npm run validate`.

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
  (see `PORTS.md` in [toolchain-manifest](https://github.com/Toolchain-Family/toolchain-manifest))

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

#### Paths in mappings

A mapping connects a source field with a target field. Both may be a **path** instead of a plain field name:

| Path | Meaning |
|------|---------|
| `mission.text` | sub-field of an object |
| `factors.political` | list inside an object |
| `strategies.title` | one field from every list entry → list of values |
| `factorDetails[category=strength]` | only the list entries where `category` is `strength` |
| `factors.*[impactType=threat]` | `*` = all sub-fields (e.g. all PESTEL categories), then filtered |

A target path such as `project.description` or `swotFactors.strengths` builds the nested object that the
target tool expects. Several mappings into the same list are appended. Plain field names work as before.
The logic lives in `mappingPath.js`, which is identical in every tool and in the Dashboard.

Two optional settings per mapping:

| Setting | Example | Effect |
|---------|---------|--------|
| `rename` | `{ "factorText": "text" }` | copies a field inside every list entry to the name the target tool shows (the original field stays) |
| `single` | `true` | takes the first value instead of a list, for target fields that hold one text (e.g. `marketDefinition.marketName`) |

In the Dashboard, `rename` is typed as `factorText→text` (several pairs separated by commas) and `single` is a checkbox.

#### Several source documents

By default a mapping reads **one** source document: the one whose title (or `name`) contains the name of the
active case, otherwise the first. With `"multiple": true` on the mapping (Dashboard checkbox *all case documents*)
it reads **all** documents of the case with that structure, e.g. three TAM-SAM-SOM analyses as three options for
SysConsens. Lists are appended, single values become a list, and every document is recorded in `sourceDocs`.

#### Documents per case

Tools save their documents with the case name in the title (e.g. `SWOT Analysis – Mosterei Hügli`) and load the
document of the active case, so one case does not overwrite another. The case comes from the `?case=` parameter
the Dashboard passes when it opens a tool.

#### Criteria and value names

- Vision-Mission-Values stores the names of its corporate values in `valueDetails` (`[{ id, name, desc }]`) next to
  the IDs in `values`. Map `valueDetails.name` to use the values elsewhere.
- Scoring imports into its criteria when the mapping target is `criteria`; every other target fills the alternatives.
- Ranker can add documents imported via a Data Import Template either as alternatives or as criteria.

Example (SWOT → TOWS):

```
factorDetails[category=strength]    → swotFactors.strengths      rename factorText→text, category→swotType
factorDetails[category=weakness]    → swotFactors.weaknesses     rename factorText→text, category→swotType
factorDetails[category=opportunity] → swotFactors.opportunities  rename factorText→text, category→swotType
factorDetails[category=threat]      → swotFactors.threats        rename factorText→text, category→swotType
```

Stored in the case document as:

```json
{ "source": "factorDetails[category=strength]", "target": "swotFactors.strengths",
  "rename": { "factorText": "text", "category": "swotType" } }
```

The Dashboard compares the manifests of all registered tools and **suggests** possible connections. These suggestions
are recalculated whenever the manifests are loaded and are only hints; the user can connect any two tools.

### Manifest Requirements

- The tool offering the manifest, must return `Access-Control-Allow-Origin: *` headers
- The manifest allows tool authors to publish metadata that autopopulates the Toolchain Tool Manager's forms when an
  administrator adds the tool to their toolchain.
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

## Roles

Who may register tools, create structures or create Data Import Templates is enforced by docPouch.
See [Roles and Permissions](Roles-and-Permissions.md).

## Reserved type / subType Pairs

The toolchain reserves the following (type, subType) pairs for its own use:

| Type | SubType | Purpose |
|------|---------|---------|
| 0    | 0       | Tool Definition Document (TDD) |
| 0    | 1       | Data Import Template |
| 0    | 2       | Data Import String |
| 0    | 3       | Documents Flow Recommendation |
| 98   | 0       | Case document (toolchain of a case, written by the Dashboard) |

All other type/subType pairs are available for tool-specific data structures. The Dashboard assigns these during role review.

## Source Tracking
All documents created by tools with incoming structures defined in their Tool Definition Document need the keys `sourceDocs` and `inheritedData` in their `content`. 
`sourceDocs` is an array with one entry (including the docPouch document ID) per document that has been used as input for this particular document. For a detailed explanation, see [Source Tracking](Source-Tracking.md).