# Agent entry point

Read `docs\README.md`, then the documents relevant to the task. Use these files as
the repository's requirements reference, not past chat summaries.

- Product scope and acceptance: `docs\produto.md`.
- Financial calculations: `docs\regras-financeiras.md` and `docs\validacao.md`.
- Confirmed decisions and open questions: `docs\decisoes.md`, `docs\pendencias.md`.
- Original context summaries: `docs\fontes\contexto-inicial.md`.

Keep prototype constraints separate from the future system architecture. Do not
promote a proposal, an observed spreadsheet behavior, or code into an approved
business requirement. Flag conflicts instead of guessing.

The prototype and its tests are requirements-discovery artifacts, not the
production system. SME feedback must be reconciled with the documented rules.

The prototype is one self-contained file: `docs\prototipo\index.html`. Do not introduce
CDNs, external assets, network requests, or runtime dependencies.

Run focused financial/JSON tests with `node --test docs\prototipo\tests\prototype.test.cjs`.
Use a real browser for changes affecting forms, downloads, printing or layout.
Update directly affected requirements and examples with implementation changes.
Preserve earlier V1 JSON values when evolving the format; never infer missing
component prices or silently reprice an imported project.
Catalog prices are copied into project records, never read live for repricing.
Autosave writes only to an authorized working file. Serialize writes, confirm
completion, and pause on errors or detected external changes; never silently
fall back to browser-only persistence or overwrite a conflicting file.
Do not include raw audio, original spreadsheets, real client data or private
guidance. Do not commit or push without explicit authorization.
