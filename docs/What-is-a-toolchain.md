# What is a toolchain?

A **toolchain** is a set of independent, specialised tools that collaborate through a shared document backbone to form a coherent workflow. Rather than building one monolithic application, a toolchain lets each tool focus on a single concern — such as criteria definition, scoring, or data import — while a common data layer ensures that documents flow between tools seamlessly and consistently.

## Core idea

In a traditional setup, every tool stores data in its own silo and must build custom integrations to exchange information with every other tool. This leads to a combinatorial explosion of point-to-point connections and makes the overall system brittle and opaque.

A toolchain eliminates this problem by introducing a **shared document store** — [docPouch](docPouch-Backend.md) — as the single source of truth. Tools no longer communicate directly with each other; instead, they read from and write to docPouch according to well-defined data structures. The result is:

- **Decoupling** — Tools can be added, replaced, or removed without modifying other tools.
- **Transparency** — Every document's provenance is recorded, making it possible to trace how data flows through the toolchain.
- **Consistency** — All tools operate on the same data structures, eliminating format mismatches.

## Key components

A toolchain consists of three kinds of components:

| Component | Role |
|-----------|------|
| **docPouch** | The shared document backbone. Stores all documents, data structures, and tool registrations. |
| **Toolchain Dashboard (TCB)** | The registration, visualisation, and import layer. Onboards tools, maps their roles to data structures, stores the resulting Tool Definition Documents, illustrates document flows, and defines Data Import Templates. |
| **Individual tools** | Specialised applications that read from and write to docPouch according to their registered roles. |

## How the pieces fit together

1. An administrator registers a new tool in the Dashboard by providing its URL. The Dashboard fetches the tool's **manifest**, which declares the document roles the tool needs.
2. During **role review**, the Dashboard maps each manifest role to a concrete data structure in docPouch, producing the Tool Definition Document (TDD).
3. With the TDD stored in docPouch, every other component can discover the tool and route documents correctly.
4. The **Dashboard** visualises the resulting document flows and lets administrators define Data Import Templates that govern how tools may import data from each other.
5. **Individual tools** read their incoming structures, process data, and write results back to docPouch, including source tracking information.

## Document flow

Documents in a toolchain are not pushed from tool to tool. Instead, each tool **pulls** the documents it needs from docPouch and **pushes** its output back to docPouch. The Tool Definition Document tells each tool which structures to look for and which ones it is expected to produce. Source tracking ensures that every output document records which input documents contributed to it, making the full data lineage traceable.

For a deeper dive into each component, see:

- [docPouch — The Document Backbone](docPouch-Backend.md)
- [Toolchain Technical Requirements](Toolchain-Technical-Requirements.md)
- [The Role of the Toolchain Dashboard](The-Role-of-the-Toolchain-Dashboard.md)
- [Tool Runtime Data Access](Tool-Runtime-Data-Access.md)
- [Source Tracking](Source-Tracking.md)
- [Toolchain Setup Process](Toolchain-Setup-Process.md)