# Adding a New Tool – Checklist

This page lists everything a tool needs to join the Toolchain-Family. Details are linked.
Nothing in the toolchain is wired to a specific tool: a tool that fulfils these points works with every other tool.

## 1. Manifest

- [ ] Serve `manifest.json` at `<tool-url>/manifest.json` with `Access-Control-Allow-Origin: *`.
- [ ] Describe every document the tool writes as a **role** with its fields (`key`, `display`, `type`, optional `items` / `reference`).
- [ ] Add the provenance fields `sourceDocs` (array) and `inheritedData` (object) to the main role.
- [ ] Keep role and field keys stable across versions.
- [ ] Validate against the schema in [toolchain-manifest](https://github.com/Toolchain-Family/toolchain-manifest): `npm run validate`.

See [Technical Requirements](Toolchain-Technical-Requirements.md).

## 2. Registration (role admin)

- [ ] An admin registers the tool in the tool pool of the Dashboard and assigns a data structure to every role.
  The result is the Tool Definition Document (type 0 / subType 0) with `toolUrl` and `assignments`.

## 3. Runtime

- [ ] Sign in to docPouch (OIDC, JWT or API key).
- [ ] Find the own Tool Definition Document by the tool URL and read `assignments` to know type/subType of each role.
- [ ] Read `?case=` (and `?instance=`) from the URL; the Dashboard passes them when it opens the tool.
- [ ] Save documents with the case name in the title and load the document of the active case
  (one case must not overwrite another).

## 4. Import

- [ ] Copy `ditImport.js` and `mappingPath.js` unchanged from an existing tool.
- [ ] Load the import list with `loadDitImports(client, { toolUrl, caseId })`; if it is empty, use the mappings of the case document.
- [ ] Show one import button per entry. On click, read the source document(s) of the entry
  (all case documents if `multiple` is set), apply `applyFieldMappings`, and, if `importString` is set, add the resolved texts to `importTarget`.
- [ ] Take the imported fields into the tool's own state. Accept lists of objects and of plain texts.
  Document which target fields the tool understands, so managers can write DITs for it.

See [Tool Runtime Data Access](Tool-Runtime-Data-Access.md).

## 5. Provenance

- [ ] After each import, record one entry per source document (`docId`, `tool`, `structure`, `importedAt`, `fields`).
- [ ] Write `sourceDocs` and `inheritedData` (at least `{}`) into every saved document.
- [ ] Keep `sourceDocs` when a document is loaded and saved again.

See [Source Tracking](Source-Tracking.md).

## 6. Roles

- [ ] Do not build own permission checks; docPouch enforces them. Show a clear message when docPouch answers 403.
- [ ] Optionally hide actions the user's role may not perform (`GET /users/whoami` returns the role).

See [Roles and Permissions](Roles-and-Permissions.md).
