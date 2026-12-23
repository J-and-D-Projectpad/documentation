# Toolchain Documentation

> 📖 **Doku online lesen:** <https://j-and-d-projectpad.github.io/documentation/>
> — PDF ([`toolchain.pdf`](toolchain.pdf)) und Offline-HTML ([`documentation-html.zip`](documentation-html.zip)) hält der CI-Build aktuell in diesem Repo.

Dokumentation und Normativa der Toolchain-Family — alles an einem Ort:

| Pfad | Inhalt | Form |
|---|---|---|
| `docs/` | Vertrags-Doku für Menschen (Registration, Runtime Data Access, Source Tracking, …) | Markdown → HTML-Site (Pages) + PDF (CI) |
| `spec/schema/` | **Manifest-Schema** — der maschinenlesbare Registrierungsvertrag | JSON Schema |
| `spec/examples/` | 10 Beispiel-Manifeste (gegen das Schema validiert) | JSON |
| `spec/scripts/` | Manifest-Validierung + Chain-Analyzer (`chain.js`) | Node |
| `spec/PORTS.md` | Chain-Semantik (`direction`: provides/consumes/both) | Doku |

## Validierung

```bash
cd spec && npm ci && npm run validate
```

CI: `.github/workflows/spec-validate.yml` (bei `spec/**`-Änderungen) und
`.github/workflows/docs.yml` (HTML-Site + PDF bei `docs/**`-Änderungen,
deployt nach GitHub Pages und committet `documentation-html.zip` + `toolchain.pdf` zurück).

Lokal bauen:

```bash
pip install -r requirements.txt
mkdocs build --strict            # HTML-Site nach site/
pandoc --defaults pdf/defaults.yaml -o toolchain.pdf   # PDF (braucht typst + pandoc)
```

## Verwandte Repos

- [Toolchain-Helpers](https://github.com/J-and-D-Projectpad/Toolchain-Helpers) — gemeinsame
  Implementierung des DIT-Import-Vertrags (`@j-and-d/toolchain-helpers`)
- [toolchain-dashboard](https://github.com/J-and-D-Projectpad/toolchain-dashboard) — Operator-App
- [toolmanager](https://github.com/J-and-D-Projectpad/toolmanager) — Registry (TTM)

`spec/` war früher das eigenständige Repo `J-and-D-Projectpad/toolchain-manifest`
(archiviert); das Schema ist die normative Referenz für das Manifest-*Format*,
diese Doku beschreibt die *Semantik* drumherum.
