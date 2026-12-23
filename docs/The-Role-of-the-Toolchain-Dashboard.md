# The Toolchain Dashboard (TCB)

The Toolchain Dashboard (TCB — **T**ool**C**hain **B**oard) is the central administrative and visualisation layer of a toolchain. It combines two responsibilities that were previously handled by separate components:

1. **Registration and wiring** — onboarding tools, mapping their declared roles to data structures, and storing the resulting Tool Definition Documents (formerly the role of the Toolchain ToolManager).
2. **Visualisation and data import** — illustrating document flows, defining Data Import Templates, and letting administrators monitor the toolchain.

Within the toolchain, the Dashboard occupies the role of a *registry, editor, and observatory*. Tools declare themselves via a manifest published at a stable URL; the Dashboard is where an administrator reviews that declaration, resolves it against the toolchain's shared data structures, persists the result, and then monitors the document flows that result.

## Why the Dashboard Handles Registration

A toolchain is composed of independently developed tools. Each tool knows its own document shapes — the roles it reads and writes — but the toolchain as a whole needs a shared, consistent set of data structures and a binding from each tool's role names to those structures. Without a central alignment step, two tools that exchange documents would have no agreed-upon contract, and an operator would have no single place to see which tools participate and what they consume or produce.

The Dashboard centralises this registration and alignment work behind an admin-gated user interface, uses automated suggestions to reduce manual mapping errors, and persists the results into docPouch, where every other component — the tools themselves, and downstream consumers — can rely on them. In short, the Dashboard is the single source of truth for *which tools exist, what they consume and produce, and how their role names map to the toolchain's data structures*.

## Registration and Wiring

### Maintaining the Tool Pool

The Dashboard maintains the **Tool Pool**: the list of all tools that participate in a toolchain. Each entry is a docPouch document of a reserved class (`type = 0`, `subType = 0`) that contains the tool's metadata, the data structures it reads and writes, and the role-to-structure assignments that result from the role review.

For every tool in the pool, the Dashboard provides full CRUD operations: listing, creating, updating, and deleting tool documents. The tool document's content is the Tool Definition Document (TDD) described in the [Toolchain Technical Requirements](Toolchain-Technical-Requirements.md) chapter, comprising:

- `name` — the tool's display name
- `description` — a human-readable description
- `url` — the public URL where the tool is hosted
- `responsible` — the person responsible for the tool
- `icon` — a base64-encoded icon stored alongside the registration
- `incomingDataStructureIDs` — the IDs of the data structures the tool reads
- `outgoingDataStructureIDs` — the IDs of the data structures the tool writes
- `assignments` — a map from each manifest role key to
  `{ structureId, type, subType }`, the binding the rest of the toolchain
  relies on for document routing

Tool documents are stored as public documents in docPouch so that all participants of the toolchain can read them.

### Registry hygiene

The Tool Pool should contain exactly one tool document per tool. Duplicate or legacy registrations must be merged or
removed: both the Dashboard and standalone tools locate a tool's TDD by matching their own URL against `content.url`,
so ambiguous duplicates or registrations without a `url` field make discovery unreliable — tools either refuse with
an "ambiguous TDD" message or cannot find their configuration at all. Documents left behind by earlier registration
rounds (for example by the retired standalone Toolchain Tool Manager) should be cleaned up when a toolchain is
migrated to the Dashboard-managed registry.

### Discovering Tools via the Manifest

Tool authors do not interact with the Dashboard directly. Instead, they publish a `manifest.json` at a stable URL (served by the tool's own web server), and the Dashboard discovers it when an administrator registers the tool by entering its URL.

When a URL is entered, the Dashboard fetches `<tool-url>/manifest.json` and validates the response. The manifest provides:

- `tool` — the tool name, used to pre-fill the registration form
- `version` — shown in the UI for informational purposes
- `description` — pre-fills the tool description
- `icon` — an optional icon, validated for size and dimensions
- `roles` — the abstract document roles the tool will read or write

Because the manifest is fetched directly from the browser, the tool's web server must return `Access-Control-Allow-Origin: *` (or an allow-list that includes the Dashboard origin) on the manifest response. Without it, the browser blocks the request and the Dashboard reports that the manifest could not be found.

### Role Review and Role-to-Structure Mapping

The manifest declares **roles** — abstract document roles the tool will read or write, each identified by a stable `key`. The Dashboard's distinctive job is to **resolve each role to a concrete docPouch data structure**, producing the `assignments` map that binds a tool's vocabulary to the toolchain's shared data structures.

For every role, the Dashboard computes a **suggestion score** that ranks all existing docPouch data structures against the role. The score combines three components:

1. **Field-name similarity** — each manifest field is compared to every structure field. Identical stems (after an English Porter stemmer and non-alphanumeric stripping) score highest; synonym-aware token overlap contributes for near-matches.
2. **Field-type compatibility** — manifest field types are matched against structure field types via a compatibility table (for example, `string` is compatible with `string`, `text`, `name`, `description`; `number` is compatible with `number`, `integer`, `float`, `value`, `score`).
3. **Reference boost** — if a manifest field declares a `reference` pointing at another role's structure name, and docPouch has a structure whose normalised name matches, the match receives a boost.

Structures that score above a suggestion threshold are offered as recommendations; the top candidates are exposed as alternatives.

For each role, the administrator chooses one of four decision modes:

| Mode | Behaviour |
|------|-----------|
| `suggested` | Use the structure the Dashboard recommended. This is the default when a suggestion exists. |
| `existing` | Pick any existing docPouch data structure from a dropdown. |
| `new` | Create a brand-new data structure in docPouch, using the role's declared `structure` fields as a starter template. |
| `unassigned` | Leave the role unassigned. Saving is still permitted, but the role has no binding. |

A role counts as **assigned** when its entry in `assignments` has non-empty `type`, `subType`, and `structureId`. The unassigned count is surfaced in the UI so the administrator can see at a glance which roles still need attention.

The role review is a gate: the save button is disabled until the review has been completed, ensuring that no tool enters the pool without an explicit decision on every declared role.

### Creating New Data Structures

When a role is set to `new`, the Dashboard drafts a data structure pre-filled from the manifest's role fields — name, description, and a field list with types and optional item types. Roles may reference other roles (via `reference` or `items` fields), so the Dashboard builds a reference graph and performs a topological sort to create dependee structures before the structures that reference them. Reference cycles are detected and refused.

New structures are created in docPouch and immediately become available as candidates for other roles in the same review session. Once all new structures are created, references that were expressed symbolically (by role name) are resolved to the freshly-issued structure IDs, and the resulting `assignments` map is assembled.

### Data Structure Listing and Categorisation

The Dashboard loads all existing data structures from docPouch and presents them sorted by `type`, then `subType`, then name. They are surfaced both in the tool's incoming/outgoing structure selectors and inside the role-review picker, where they are scored and ranked per role. This gives the administrator a complete view of the toolchain's data vocabulary at the moment a tool is registered.

### Icon Handling

Icons can come from either the manifest or a manual upload. The Dashboard compresses and re-encodes icons client-side so that the longest side is at most 256 px and the base64 payload does not exceed 40 KB. This keeps tool registrations self-contained and lightweight enough for storage in docPouch. Icons that cannot be brought within the limits are rejected with a warning, but onboarding of the tool is not blocked.

## Visualisation and Data Import

### Creating Dashboard Structures

Since the Dashboard can only be used by administrators, it can create its needed structures on docPouch itself, if needed. This includes the following structures:

#### Data Import Template (Type 0 / SubType 1)
Describes what data can be imported from which structures.

|Field  |Display Name  |Type  |Items  |
|--|--|--|--|
|toolID  |ID of tool importing into  |string  |—  |
|structures  |Structures  |array  |Data Import String document IDs, or inline import definitions with the fields below  |

#### Data Import String (Type 0 / SubType 2)
Holds the actual import payload. Fields:

|Field  |Display Name  |Type  |Items  |
|--|--|--|--|
|templateName  |Name of Template  |string  |—  |
|incomingStructureId  |ID of incoming structure  |string  |—  |
|importString  |Import String  |string  |—  |

#### Documents Flow Recommendation (Type 0 / SubType 3)
Describes the intended flow path for documents between tools in the toolchain. The format is as follows:

A Documents Flow Recommendation is a docPouch document of type `0`, subType `3`. Its `content` contains an array of flow entries, each linking a source structure to a destination tool and structure:

```json
{
  "flows": [
    {
      "fromStructureId": "yn9RamcNfp8KW1kJ",
      "toToolId": "ri41BkXyQe7V8t9I",
      "toStructureId": "pVI68NNmy2zGJdJS"
    },
    {
      "fromStructureId": "dB0cmoT6RtgNT7Mx",
      "toToolId": "Xk7pQs2WvnLm9AeR",
      "toStructureId": "EBHE9hAAYL8cE1jJ"
    }
  ]
}
```

Each flow entry specifies:

| Field | Type | Description |
|-------|------|-------------|
| `fromStructureId` | string | The docPouch structure ID of the source (outgoing) structure |
| `toToolId` | string | The docPouch document ID of the Tool Definition Document for the destination tool |
| `toStructureId` | string | The docPouch structure ID of the destination (incoming) structure |

### Defining Data Import Templates (DIT) and Import Strings

The Data Import Template is a docPouch document with type 0 and subtype 1. It contains the ID of the Tool Definition Document this template is aimed at in `toolID`.
The key `structures` contains an array of import options. Each option is either an **inline object** carrying the three keys below, or the **document ID of a Data Import String** (type 0/subType 2) that holds the same keys — tools accept both forms.

Each option

- relates to an **incoming structure** defined in the Tool Definition Document by its ID (`incomingStructureId`)
- has a **name** that identifies the template to the user (`templateName`)
- provides an **import string** (`importString`): a template in which bracketed references to the incoming structure's field keys — e.g. `[name]` — are replaced with the corresponding values of the source document; any remaining text is kept verbatim.

If there is no Data Import Template available for a tool in the toolchain, it cannot import any data. A tool may only import data according to a DIT — this ensures that every data flow is explicitly defined and controlled by an administrator.
There can be multiple Data Import Templates per document structure, extracting different parts.

**Example content of a Data Import Template**

```json
{
  "toolID": "ri41BkXyQe7V8t9I",
  "structures": [
    {
      "incomingStructureId": "qkim3NI8h4BQCFrK",
      "importString": "[name]",
      "templateName": "Corporate Values"
    },
    {
      "incomingStructureId": "kJ4ZZvtsSTbpR1VH",
      "importString": "[Name]",
      "templateName": "Value Goals"
    },
    {
      "incomingStructureId": "UiXcfUe3zhpFpLfb",
      "importString": "[name]",
      "templateName": "Normative Core"
    }
  ]
}
```

> **Dashboard materialisation (resolved):** when an administrator saves a Data Import Template through the
> Dashboard's data-flow editor, the Dashboard materialises each entry with the structured `fieldMappings` array
> (option B) as the authoritative import definition and validates it against both structure definitions at write
> time via the shared package `@j-and-d/toolchain-helpers`. Entries without `fieldMappings` carry an
> `importString` in the value-substitution grammar described above (option A); the earlier `=>`-pair encoding was
> replaced by the contract grammar (toolchain-dashboard#29, #30). Consuming tools resolve both entry forms —
> inline and ID references to materialised type 0 / subType 2 documents — through the same shared package.

### Illustrating Document Flows
Document flows are purely informational and are not enforced by code. They define where documents of a certain structure are expected to flow through the toolchain. Additionally, since documents are expected to **document** their source documents, the actual flow of documents can be visualised as well.

The Dashboard uses two sources of flow information:

1. **Declared flows** — Documents Flow Recommendations (type 0, subType 3) define the intended data paths between tools and structures.
2. **Actual flows** — The `sourceDocs` field in each document's content records which upstream documents contributed to it, allowing the Dashboard to reconstruct and display the real data lineage. See [Source Tracking](Source-Tracking.md) for details.

The Dashboard cross-references both sources to show administrators both the planned and the actual document flows, highlighting any discrepancies.

## Authentication and Access Control

The Dashboard's **tool management view** is restricted to administrators. After OIDC authentication (Authorization Code Flow with PKCE) against the docPouch server's identity provider, the Dashboard verifies that the authenticated user is an administrator before showing the tool-management view. All other views — the tool library, the chain workspace, the data-flow editor, and the embedded tool views — are available to every authenticated user; unauthenticated visitors are redirected to the start page.

The OIDC client registration requires a registration token issued by the docPouch administrator, which is supplied during the first-time server configuration and persisted locally so subsequent visits skip the configuration step. This ensures that only operators with the appropriate credentials can alter the toolchain's tool registry.

## Relationship to Other Toolchain Components

### To docPouch

The Dashboard is the registrar of the toolchain. It owns the reserved tool document class (`type = 0`, `subType = 0`) and is the component that creates the shared data structures tools later read and write. Without the Dashboard, docPouch would not know which structures a tool consumes or produces, nor the role-to-structure bindings that make document routing possible.

### To Individual Tools

The Dashboard is the consumer of each tool's `manifest.json`. It does not run tools; it reads their self-declaration and translates it into toolchain-wide registrations. Tools are responsible for serving a CORS-accessible manifest with the correct role, field, and reference metadata; the Dashboard is responsible for interpreting it and persisting the result.

### To the Tool Definition Document (TDD)

The Dashboard is the editor that produces TDDs. The TDD's `assignments` field — mapping each manifest role key to `{ structureId, type, subType }` — is the direct output of the Dashboard's role-review workflow and is the contract that makes source tracking and document routing possible across the toolchain.

## The Manifest → TDD → Assignments Pipeline

The workflow the Dashboard enforces, end to end, is:

1. The administrator enters the tool URL.
2. The Dashboard fetches and parses `<url>/manifest.json`.
3. The manifest populates the tool identity fields (name, description, icon, version) and the list of roles.
4. The administrator opens the **Roles Review** modal. Saving is disabled until the review is complete.
5. For each role, the Dashboard suggests best-matching existing structures (scored); the administrator picks `suggested`, `existing`, `new`, or `unassigned`.
6. On confirmation, any new structures are created in dependency order (topological), references are resolved to real structure IDs, and the `assignments` map is assembled.
7. On save, the Dashboard writes the tool document — the TDD — to docPouch, including the `assignments` and the incoming/outgoing structure IDs, making the tool discoverable to the rest of the toolchain.

The result is a registered tool whose role vocabulary is bound to the toolchain's shared data structures, ready to participate in document flows alongside the other tools in the pool.