# Roles and Permissions

The toolchain uses four roles. Each role includes all rights of the roles below it.

| Role | Typical person | Responsibility |
|------|----------------|----------------|
| **Super-admin** | Operator of docPouch and the Dashboard | Runs the system, manages users and roles, defines protection rules |
| **Admin** | Developer who builds or integrates a tool | Registers tools in the tool pool and maintains their data structures |
| **Manager** | One person per student team | Assembles the team's toolchain for its case and defines the data imports (DITs) |
| **Team member** | Every student of a team | Fills in the tools, imports data through DITs, saves results |

## Rights

| Action | Member | Manager | Admin | Super-admin |
|--------|:-:|:-:|:-:|:-:|
| Fill in tools, save own documents | ✓ | ✓ | ✓ | ✓ |
| Read documents of the own team and add content | ✓ | ✓ | ✓ | ✓ |
| Import data through DITs | ✓ | ✓ | ✓ | ✓ |
| Create, change, remove Data Import Templates (type 0 / subType 1) | | ✓ | ✓ | ✓ |
| Register tools (Tool Definition Documents, type 0 / subType 0) | | | ✓ | ✓ |
| Create, change, remove data structures | | | ✓ | ✓ |
| Manage users and roles, protection rules, database export/import | | | | ✓ |
| Change or remove documents of other users | | | | ✓ |

## Teams and visibility

- A **team** is a docPouch **group**; a **course** is a docPouch **department**.
- Tool documents, case documents and case DITs are shared with the group, so only the team sees them.
- DIT templates are shared with the department, so every team of the course can use them.
- Tool Definition Documents are public.

## Implementation in docPouch

docPouch enforces the roles on the server; the Dashboard and the tools only hide what a role may not do.

**User role.** `isAdmin: true` marks the super-admin (existing admins keep full rights). All other users have
`role`: `member` (default), `manager` or `admin`. Only super-admins change `isAdmin` or `role`.
`GET /users/whoami` returns the effective role.

**Structures.** Admins and super-admins create, change and remove data structures.

**Protected structures.** The super-admin can require a minimum role for writing documents of a structure.
docPouch has no built-in knowledge of the toolchain; the rules are configuration:

| Endpoint | Method | Who | Purpose |
|----------|--------|-----|---------|
| `/structures/protected/list` | GET | any user | list the rules |
| `/structures/protected/set` | POST | super-admin | `{ "type": 0, "subType": 1, "minRole": "manager" }` |
| `/structures/protected/remove` | DELETE | super-admin | `{ "type": 0, "subType": 1 }` |

A rule applies to creating, changing and removing documents of that structure, also for group members who
could otherwise edit a shared document. Rejected requests return HTTP 403 (`ROLE_REQUIRED_FOR_STRUCTURE`).

Recommended rules for a toolchain installation:

| Type / subType | Structure | minRole |
|----------------|-----------|---------|
| 0 / 0 | Tool Definition Document | `admin` |
| 0 / 1 | Data Import Template | `manager` |
| 98 / 0 | Case document (optional) | `manager` |

The rules are included in the JSON export and import of the database.
