# Toolchain Manifest Schema

Unified JSON Schema for Toolchain-Family tool manifests, aligned with the
[Toolchain Tool Manager (TTM)](https://github.com/J-and-D-Projectpad/toolmanager) contract.

## What it does

- Defines the required/optional fields of `manifest.json` (`tool`, `version`,
  `matchBy`, `description`, `icon`, `roles[]`).
- Enforces stable role/field keys (`^[A-Za-z][A-Za-z0-9_]*$`) — keys become
  `tool.assignments` keys and must not be renamed between versions.
- Restricts field `type` to the TTM-known vocabulary: `string`, `number`,
  `boolean`, `array`, `object` plus the aliases TTM normalises
  (`text`, `integer`, `float`, `double`, `bool`, `list`, `struct`, `document`, `record`).
- Supports `items` (typed arrays) and `reference` (object references to other roles).
- Optional role field `direction` (`provides` | `consumes` | `both`) for chain
  semantics — see [PORTS.md](PORTS.md).
- Documents the provenance convention: the main role of every tool declares the
  provenance fields `sourceDocs` (array) and `inheritedData` (object) as its last
  fields — see the [toolchain documentation](https://github.com/J-and-D-Projectpad/documentation),
  topic *Source Tracking*. `scripts/chain.js` ignores these fields when matching
  (compliance finding D11).

## Normative status

This schema is the **single normative definition of the manifest format**. The
toolchain documentation describes the semantics around it (role direction,
provenance, data-flow, import strings) and links here instead of restating field
definitions. If documentation and schema ever diverge, this schema and the TTM
implementation are authoritative.

## Chain compatibility

`scripts/chain.js` mirrors the TTM scoring model (stemmed field names, type
compatibility, reference boost + coverage penalty) and derives candidate
chain edges between all manifests in `examples/`, written to `tools-ports.json`:

```bash
node scripts/chain.js
```

## Usage

```bash
npm install
npm run validate          # validates all examples/*.json
node scripts/validate.js path/to/manifests-dir
```

## Serving a manifest (TTM contract)

1. Serve `manifest.json` at `<your-tool-url>/manifest.json`.
2. Return `Access-Control-Allow-Origin: *` on the manifest response.
3. Keep role `key`s stable across versions.
