---
name: genealogy-research
description: Trace ancestors backward from family records, verify parent-child links, and build a sourced family history. Use for genealogy research, Ahnentafel numbering, census and archive searches, interactive family trees, ancestry reports, and shareable genealogy exports.
metadata:
  author: "Steve Ruiz"
  source: "https://gist.github.com/steveruizok/9741dbc3726334adbc037f7316aa1914/748db7297a86a7b02e2a8053bdac12928f7dfa5c"
  version: "1.0.0"
---

# Genealogy Research

Trace direct ancestors using Ahnentafel numbering. Track each person and source with `scripts/tk.mjs`, look up records with `scripts/web.mjs`, and generate an interactive tree with `scripts/build-site.mjs`.

Adapted from [Steve Ruiz’s genealogy-research gist](https://gist.github.com/steveruizok/9741dbc3726334adbc037f7316aa1914). This edition adds Firecrawl search, filters ad links, and fixes the image viewer.

Resolve all relative paths against this skill's directory (`<SKILL_DIR>`). Read `references/archives-and-gotchas.md` and `references/subagent-brief-templates.md` before launching subagents.

## Core Rules (Non-Negotiable)

1. **Search strictly backward.** List each ancestor's children (names and approximate years from the ancestor's own records) for family reconstruction and disambiguation, and **do not** research children forward (except along the direct ancestor line). If a sibling/child's record is checked strictly to recover a *parent's* maiden name or cemetery lot, cite it solely as a source for the parent.
2. **Stop at cold or low-confidence leaves.** Never guess or attach a same-name person without corroborating links (spouse, children, dates, location, burial, obituary). Mark every terminal leaf `cold` or `low_confidence` and record the **exact evidence needed to warm it** (certificate, census, will, parish register).
3. **Require full ancestor fields.** For every named ancestor, record: full name (& variants), birth date/place, profession/occupation, major life events & migrations (military, residences, church/civic roles), marriages, children (not researched forward), death date/place, burial place (cemetery, plot, Find a Grave ID), parents, sources/citations (exact URLs), contradictions/errors caught, and warming evidence. Missing fields are acceptable and must be marked honestly.
4. **Separate evidence tiers.** Distinguish **Direct evidence** (quote verbatim), **Secondary / indexed**, **Interpretation**, and **Inference**; rate confidence (`high`, `medium`, `low`, `unverified`).
5. **Protect living persons.** Keep living ancestors minimal (no SSNs, phone numbers, emails, or exact current private street addresses).
6. **Respect delegation & model constraints.** Use subagents only when the operator requested/authorized delegation. If the operator pins a model or max-agent count, pass the exact `provider/id` on every child call and stay within the limit. Never access other machines on the network unless explicitly instructed.
7. **One writer per canonical file.** Parallel workers write only to `notes/<worker-id>.md`, append-only ticket notes (`tk.mjs note`), and append-only comms channels (`tk.mjs post`). The parent orchestrator owns canonical `tickets/A-*.json`, `tree.json`, `genealogy.md`, and `tree.html`.

## Workspace Layout

Create a dedicated project directory `<ROOT>` (e.g. `~/Developer/<slug>-genealogy`):

```text
<ROOT>/
├── README.md
├── genealogy.md          # Master report (summary, ASCII tree, highlights, errors caught, warming roadmap)
├── tree.html             # Interactive visual pedigree graph + outline explorer (generated)
├── tree.json             # Structured JSON export + invariants (generated)
├── ancestors.csv         # Spreadsheet-ready export (generated)
├── tickets/              # A-<n>.json + append-only A-<n>.notes/ (Ahnentafel numbering)
├── comms/                # Append-only topic channels (#general, #<surname>, #leads, #conflicts)
├── nodes/                # Compiled canonical dossiers (paternal-line.md, maternal-line.md)
├── notes/                # Raw per-wave subagent reports (w1-..., w2-...)
├── evidence/             # Permanently saved, verified full-res images (portraits/, census/, vital-records/, obituaries-and-clippings/, headstones/)
└── .cache/               # 24h web/FG cache (excluded from distribution)
```

**Ahnentafel numbering:** Proband = `A-1`; father of `A-n` = `A-(2n)`; mother of `A-n` = `A-(2n+1)`. Each parent ticket `dependsOn` its child (`A-4` depends on `A-2`) because backward research proves parents from the child.

## Phase 1: Bootstrap & Verify Environment (1–2 min)

1. Check the tools needed for this task.
   - Use Node.js (tested on Node 24) for the tracker and tree builder. Both run offline without extra packages.
   - For browser commands, use Google Chrome and `playwright-core`. The helper checks `PLAYWRIGHT_CORE_PATH`, installed modules and the npx cache. If needed, run `npm install --prefix "$HOME/.local/share/genealogy-research" playwright-core` and set `export PLAYWRIGHT_CORE_PATH="$HOME/.local/share/genealogy-research/node_modules/playwright-core/index.mjs"`.
   - For general search, check `firecrawl --status`. The default Firecrawl search can use credits and sends queries to Firecrawl. If unavailable or unwanted, pass `--engine=startpage` to `search` and `msearch` for Chrome search. Only send approved details about living people to external services.
2. Create `<ROOT>/{tickets,comms,nodes,notes,evidence/{portraits,census,vital-records,obituaries-and-clippings,headstones}}`.
3. Seed `A-1` (proband) plus the user's known starting relatives via `scripts/tk.mjs create`. **Never assume seed clues are error-free** — operators frequently conflate a grandfather with a father or swap grandmothers. Leave uncertain grandparent slots unassigned until Wave 1 verifies them.
4. Set `GENEALOGY_ROOT=<ROOT>` (or pass `--root=<ROOT>` on every script call).

```bash
node <SKILL_DIR>/scripts/tk.mjs --root=<ROOT> create A-1 --title="Jane Doe" --rel="Subject (Proband)" --status=living --conf=high --summary="..."
```

## Phase 2: Wave-Based Parallel Research

Work through each branch yourself unless delegation is authorized and available. For parallel work, only the primary agent assigns tasks. Keep browser-heavy waves to at most six workers or the operator’s lower limit. Give each worker a distinct surname, region, or archive to avoid competing for the same service.

- **Wave 1 (Anchor & Disambiguate):** Verify Generations 1–3 via official obituaries, funeral homes, Find a Grave, and 1950 U.S. Census. Catch any seed-clue conflations immediately and report them to the operator.
- **Waves 2–N (Push Frontier Backward):** Use `tk.mjs ready` to pick open/partial branches. Prefer **direct archives/APIs** (see `references/archives-and-gotchas.md`) over general web search. General search runs on Firecrawl by default, with no ads; §0 of that file has its 1950 census and Ancestry lookups.
  - Check **FamilySearch maintenance banners**; if imminent, batch-grab public `/en/<ID>/<slug>` URLs first (`--wait=5000 --no-cache`).
  - Visually inspect primary documents (1950 census IIIF crops, Find a Grave "Other" death certs/clippings, headstones) using the multimodal `read` tool. Use `scripts/web.mjs fg-image` to save full-resolution public images from a Find a Grave photo page.
  - Immediately copy every verified image to `<ROOT>/evidence/<category>/` with **`A<n>` prefixes** (e.g. `A10-A11-family-1920.jpg`) so `build-site.mjs` auto-attaches them. Verify with `file` that each saved file is a valid image (not an HTML error page).
- **Recover interrupted work.** If supported, resume the worker with the salvage template in `references/subagent-brief-templates.md`. Otherwise compile the findings already saved in ticket notes and reports, marking any gaps.
- **Between Waves (Parent):**
  1. Read `tk.mjs inbox` and every completed `notes/w*.md`.
  2. Update `tickets/A-*.json` (use **single quotes** or Node when text contains a dollar sign, or bash will eat the amount).
  3. Create new parent tickets with `--deps=<child>`.
  4. Sync an external board only if the user requested it and approved the destination.
  5. Repeat until every terminal leaf is `cold` or `low_confidence`.

## Phase 3: Compile & Audit

1. Run `build-site.mjs` and verify `nonColdLeaves: []` and `brokenDeps: []`:
   ```bash
   node <SKILL_DIR>/scripts/build-site.mjs --root=<ROOT> --title="Genealogy of Jane Doe" --records-dir=evidence
   ```
2. Compile `nodes/paternal-line.md` and `nodes/maternal-line.md` using the template in `references/subagent-brief-templates.md`. Use only local `tree.json` and `notes/*.md`. Include profiles in Ahnentafel order and a cross-report discrepancies appendix. If authorized, assign one compiler to each side within the worker limit.
3. Patch any typos or stale `warmWith` strings flagged in the discrepancy appendices back into `tickets/A-*.json`, and re-run `build-site.mjs`.
4. Write the master **`<ROOT>/genealogy.md`**: executive summary & coverage table, seed-clue corrections, narrative highlights, full ASCII Ahnentafel tree (`tk.mjs tree`), major discrepancies/errors caught table, prioritized warming roadmap, and directory index.
5. Sanity-check `nodes/*.md` for zero missing `A-*` IDs from `tree.json` and zero leaked SSNs/emails/private living-person details.

## Phase 4: Visual Interactive Website

`scripts/build-site.mjs` generates a standalone offline **`tree.html`** featuring:
- **Horizontal left-to-right pedigree graph (default)** with dark graphite theme, left-border status accents & subtle diagonal gradient tints (`complete`, `partial`, `living`, `low_confidence`, `cold`), pure-CSS rounded elbow connectors, and per-node collapse/expand toggles (`▾`/`▸`).
- **Outline view switcher**, drag-to-pan, zoom (`−` / `% fit` / `+`, `35%`–`175%`), keyboard support (`Escape`, `Enter`/`Space`).
- **Live search & status filter** with match counter, non-match dimming, and auto-expand + scroll to first match.
- **Collapsible detail drawer** with clickable child/parent navigation links, summary, warming evidence, and **auto-attached inline record thumbnails with a click-to-zoom lightbox** (matched by `A<n>` filename prefix in `--records-dir`, or via explicit `--records-map=records.json` mapping `{"A-10": [{"src":"records/census/...jpg","caption":"..."}]}`).

Use `--clean` to emit a distribution-ready `tree.html`, `data/tree.json`, and `data/ancestors.csv` with internal agent notes, comms messages, and assignee fields stripped.

## Phase 5: Package for Distribution (When Requested)

Follow the checklist in `references/subagent-brief-templates.md` §4:
1. Stage into a temporary directory with a single top-level `<slug>/` folder (no tarbombs).
2. Run `build-site.mjs --root=<ROOT> --out=<stage>/<slug> --title="..." --clean --records-dir=records` after copying **only** verified full-res images into `<stage>/<slug>/records/` (plus `records/transcripts/` with clean relevant excerpts only — strip unrelated newspaper boilerplate).
3. Include clean `README.md`, `genealogy.md`, `dossiers/paternal-line.md`, `dossiers/maternal-line.md` (stripped of internal `/Users/...`, `/tmp/`, `notes/w*.md`, model names, and local corpus ledgers), and `records/MANIFEST.md` (listing every included record + a "Notable Exclusions" section).
4. **Exclude** `.cache/`, `tools/`, `comms/`, `notes/`, `tickets/`, thumbnails, duplicates, generic cemetery signs, blocked HTML files, and disputed/false-lead images.
5. Zip with `zip -rq <slug>-YYYY-MM-DD.zip <slug> -x "*.DS_Store" "__MACOSX/*"`, verify with `unzip -tq`, and grep the staging tree to confirm zero leaked local paths, tokens, model names, or SSNs.
