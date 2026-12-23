# docPouch — The Document Backbone

docPouch is the shared document server that underpins every toolchain. All tools and the Toolchain Dashboard (TCB) read from and write to the same docPouch instance, making it the single source of truth for all data in the toolchain.

## What docPouch provides

docPouch is a RESTful document server that stores structured documents grouped by **type** and **subType**. Its core concepts are:

| Concept | Description |
|---------|-------------|
| **Document** | A JSON content blob stored under a unique ID, classified by type and subType. Documents can be public or restricted to specific groups and departments. |
| **Structure** | A schema definition that describes the expected fields, their types, and their display names for a given type/subType pair. Structures enforce consistency across documents of the same kind. |
| **Type / SubType** | A two-level classification system. Each (type, subType) pair corresponds to exactly one structure — the server rejects structure creations and updates that would duplicate a pair. For example, type `1`, subType `0` might define the structure for a "Criterion" document. |
| **User** | An authenticated identity with a department and group assignment. docPouch uses these to enforce access control. |

## Role in the toolchain

Within a toolchain, docPouch serves three distinct purposes:

1. **Document storage and retrieval** — All tools store their output documents in docPouch and read their input documents from it. No tool communicates directly with another; docPouch is the only data channel.
2. **Structure registry** — Every document type used in the toolchain is defined by a docPouch structure. The Dashboard creates these structures during role review, and both tools and the dashboard rely on them to interpret documents correctly.
3. **Tool registry** — Tool Definition Documents (TDDs) are stored in docPouch as public documents of type `0`, subType `0`. This allows any component to discover which tools are registered and what data structures they consume or produce.

## Access control

docPouch supports per-document access control based on:

- **Public visibility** — Documents can be marked as public, making them readable by any authenticated user.
- **Group sharing** — Documents can be shared with the author's group.
- **Department sharing** — Documents can be shared with the author's department.

These visibility settings are read grants only: updating or deleting a document is restricted to its owner and
administrators, regardless of the sharing configuration. (Optional server-side protected-structure rules can further
restrict writes on specific type/subType pairs to a minimum role.)

Tool Definition Documents are always public so that every toolchain participant can read them. User-facing documents typically follow the access rules appropriate to their content.

## Authentication

docPouch authenticates users via OIDC (OpenID Connect) and expects a valid JWT (JSON Web Token) in the `Authorization: Bearer <token>` header. API keys are also supported for server-to-server communication.

The toolchain relies on docPouch's authentication for both the Dashboard (which requires admin-level access) and individual tools (which authenticate as regular users or via API keys).

## Reserved type/subType pairs

The toolchain reserves the following (type, subType) pairs for its own use:

| Type | SubType | Purpose |
|------|---------|---------|
| 0 | 0 | Tool Definition Document (TDD) |
| 0 | 1 | Data Import Template |
| 0 | 2 | Data Import String |
| 0 | 3 | Documents Flow Recommendation |
| 98 | 0 | Toolchain case document (Dashboard workspace) |

All other type/subType pairs are available for tool-specific data structures. The Dashboard assigns these during role review.

## Further reading

- [Toolchain Technical Requirements](Toolchain-Technical-Requirements.md) — details on structures, manifests, and TDDs
- [The Role of the Toolchain Dashboard](The-Role-of-the-Toolchain-Dashboard.md) — how the Dashboard creates and manages structures, registers tools, and visualises document flows
- [Toolchain Cases and the Workspace](Toolchain-Cases-and-Workspace.md) — how toolchains are assembled, connected, and persisted as case documents