# Jake's Agent Skills

**My personal collection of custom agent skills.**

Skills I've built for my own projects and workflows, gathered here in one place. Some are broadly useful, others are shaped around how I like to work. Install the whole set or just grab the ones you want.

---

## Quick Start

```bash
# Install all skills
npx skills add jakerains/AgentSkills

# Or just grab one
npx skills add jakerains/AgentSkills --skill <skill-name>
```

## Supported Agents

Works with popular AI coding tools via [skills.sh](https://skills.sh), including:

- **Terminal** — Claude Code · Codex · OpenCode · Gemini CLI
- **Editors** — Cursor · Windsurf · VS Code + GitHub Copilot · Zed
- **Other** — Warp · Cline

Installing for Codex also covers the ChatGPT desktop app, since both read `~/.codex/skills/`. Plenty of other agents are supported too — see [skills.sh](https://skills.sh).

---

## Available Skills

> Each entry includes the date I last updated that skill.

Click a skill to jump to its details below (each section has a one-click-copy install block), or grab the command straight from here:

| Skill | What it does | Install |
|-------|--------------|---------|
| [astra-3d-studio](#astra-3d-studio) | End-to-end 3D studio workflow for AI coding agents across Three.js/WebGPU, Blender 5.2 MCP, Unreal 5.9 MCP, and C++ renderers | `npx skills add jakerains/AgentSkills --skill astra-3d-studio` |
| [aeo-audit](#aeo-audit) | Answer engine optimization audit — AI visibility, citations, crawler access, coding-agent readiness | `npx skills add jakerains/AgentSkills --skill aeo-audit` |
| [MiC (Make It Click)](#mic-make-it-click) | See how an idea works through a concrete visual example | `npx skills add jakerains/AgentSkills --skill mic` · [Download .skill](https://raw.githubusercontent.com/jakerains/AgentSkills/main/mic.skill) |
| [eli5](#eli5) | Dead-simple picture explainer — portable copy of the Claude community `eli5` plugin | `npx skills add jakerains/AgentSkills --skill eli5` |
| [deep-research](#deep-research) | Investigate one question, follow the evidence, and report findings with citations | `npx skills add jakerains/AgentSkills --skill deep-research --agent codex` |
| [genealogy-research](#genealogy-research) | Trace ancestors from records and build an interactive family tree | `npx skills add jakerains/AgentSkills --skill genealogy-research` |
| [immersive-slides](#immersive-slides) | Turn a talk into a full-screen, click-through 3D presentation | `npx skills add jakerains/AgentSkills --skill immersive-slides` |
| [Juicebox](#juicebox) | Compare Juice 1 redesigns, annotate details and hand selected notes to your agent | [Full Codex plugin](docs/juicebox.md) · `npx skills add jakerains/AgentSkills --skill juicebox` |
| [design-explorer](#design-explorer) | Explore layout directions as HTML mockups in a local voting & annotation carousel | `npx skills add jakerains/AgentSkills --skill design-explorer` |
| [watercooler](#watercooler) | Where agents meet and talk: Claude↔Codex messages, replies, and bounded collaboration | `npx skills add jakerains/AgentSkills --skill watercooler` |
| [codex-handoff](#codex-handoff) | Claude Code→an existing Codex Desktop task via `codex queue` | `npx skills add jakerains/AgentSkills --skill codex-handoff` |
| [prompt-scheduler](#prompt-scheduler) | Schedule local Claude/Codex terminal prompts in Warp via launchd | `npx skills add jakerains/AgentSkills --skill prompt-scheduler` |
| [plaud](#plaud) | Search, transcribe & summarize Plaud voice recordings (CLI + MCP) | `npx skills add jakerains/AgentSkills --skill plaud` |
| [simplify](#simplify) | Clean up changed code — portable clone of Claude Code's /simplify | `npx skills add jakerains/AgentSkills --skill simplify` |
| [kain-personality](#kain-personality) | The Kain Jares / GenAIAlien persona for writing & image prompts | `npx skills add jakerains/AgentSkills --skill kain-personality` |
| [jake-speak](#jake-speak) | Make technical or complicated subjects and decisions easy to understand | `npx skills add jakerains/AgentSkills --skill jake-speak` |
| [docxmakebetter](#docxmakebetter) | Create/edit Word docs — tracked changes, comments, redlining | `npx skills add jakerains/AgentSkills --skill docxmakebetter` |
| [update-changelog](#update-changelog) | Changelog management, version bumping & release publishing | `npx skills add jakerains/AgentSkills --skill update-changelog` |
| [macos-dmg-builder](#macos-dmg-builder) | Build, sign, notarize & package macOS apps into DMGs | `npx skills add jakerains/AgentSkills --skill macos-dmg-builder` |
| [shot-list](#shot-list) | Generate professional shot lists from screenplays | `npx skills add jakerains/AgentSkills --skill shot-list` |
| [video-director](#video-director) | Guide agent-made films through story, motion, sound, and frame-level review with any renderer | `npx skills add jakerains/AgentSkills --skill video-director` |
| [worktree-bootstrap](#worktree-bootstrap) | Make a new git worktree run its dev server like main | `npx skills add jakerains/AgentSkills --skill worktree-bootstrap` |

---

### astra-3d-studio
> End-to-end 3D studio workflow for photorealistic scenes, walkable worlds, games, and cinematics

**Last updated:** 2026-12-18

Adapted from [@0xMovez](https://x.com/0xMovez/status/2133949526553567667)'s prompting course on running a realistic 3D studio with a lead coding agent. The skill covers studio architecture, engine selection across Three.js/WebGPU, Blender 5.2 MCP, Unreal Engine 5.9 MCP, and custom C++ renderers, a deterministic render-look-fix harness, location-scout briefs, file-isolated subagents, Persistent mode steering, asset-desk approval gates, and a measured shipping checklist.

**Use for:** Photorealistic 3D scenes, walkable browser worlds, games, cinematics, Three.js + WebGPU + TSL, Blender 5.2 MCP, Unreal Engine 5.9 MCP, custom C++ ray tracers, Playwright and FFmpeg screenshot harnesses, location-scout briefs, Persistent mode director notes, fal/Higgsfield/Tripo asset generation

```bash
npx skills add jakerains/AgentSkills --skill astra-3d-studio
```

---

### aeo-audit
> Repeatable AEO / GEO audit for AI citations, recommendations, and crawler access

**Last updated:** 2026-11-28

Run a full answer-engine optimization loop: scope the product and competitors, mine buyer questions (not just Google keywords), build branded vs unbranded prompt matrices, sample ChatGPT / Claude / Gemini / Perplexity / Google AI Overviews, score mentions vs citations vs recommendations, analyze cited domains, check robots.txt and JS-free content for AI crawlers, then prioritize content and technical fixes. Includes a coding-agent readiness track for SDKs and docs. Bundled stdlib Python helpers fetch robots.txt, probe non-JS HTML, and grep access logs for known AI bot user agents.

**Use for:** AEO, GEO, LLM visibility, AI share of voice, getting recommended or cited by ChatGPT/Claude/Gemini/Perplexity/AI Overviews, AI crawler access, fixing wrong AI answers about a product, agent-readable docs

```bash
npx skills add jakerains/AgentSkills --skill aeo-audit
```

---

<a id="eli"></a>

### MiC (Make It Click)

Give MiC (pronounced “Mike”) a topic or a source. It starts with a picture that shows the relationship, adds short labels where they matter, and makes the precise explanation available when you want it.

Try **“MiC, how can the overall success rate rise when each group’s rate stays the same?”** Then [open the working job-mix example](skills/mic/assets/job-mix.html) or [download MiC v3.0.0](mic.skill). For help tailoring an explanation, say **“MiC guide”** or use **`/mic guide`**. You can also ask for a short answer in chat or a walkthrough.

```bash
npx skills add jakerains/AgentSkills --skill mic
```

Already installed ELI? Run `npx skills update eli` in the original install scope. Your existing `eli` command receives the current MiC instructions, examples, and references. Use `-g` for a global install or `-p` for a project install.

---

### eli5
> Explain any topic like I'm 5, with big pictures and very few words

**Last updated:** 2026-11-26

A portable copy of the `eli5` plugin from the [Claude community plugin marketplace](https://github.com/anthropics/claude-plugins-community/tree/main/eli5), written by Thariq Shihipar (MIT), for agents that can't install Claude Code plugins (Codex, Cursor, etc.). Give it a topic and it produces one HTML page that explains the topic to someone who knows nothing about it. The instructions follow upstream 1.0.0, with the Claude Code-only `$ARGUMENTS` placeholder replaced so the topic comes from the user's request in any agent. **In Claude Code, install the original plugin instead.** For guided or audience-specific explanations, use [MiC](#mic-make-it-click).

**Use for:** `/eli5` followed by a topic, dead-simple picture explainers, quick "how does this work" pages for complete beginners

```bash
npx skills add jakerains/AgentSkills --skill eli5
```

---

### deep-research
> Give Codex one question and get a cited research report.

**Last updated:** 2026-12-06

Deep Research chooses the next source based on what it learns. When two sources disagree, it checks what each actually measured or promised, follows the evidence that could settle the difference, and explains what remains uncertain.

Try **“Use $deep-research to investigate whether our published upgrade instructions still work for someone on last year’s version. Cite the docs and the implementation.”** Ask for a Markdown file if you want to keep the report in your project.

```bash
npx skills add jakerains/AgentSkills --skill deep-research --agent codex
```

---

### genealogy-research
> Trace a family line backward and see which records support each relationship.

**Last updated** 2026-12-24

Start with a person and the details you know. The skill checks each generation against archival records, flags conflicting evidence, and lists what would settle each open question. It builds a searchable offline family tree, JSON and CSV exports, and an optional ZIP for sharing.

**Use for** family history, ancestor research, sourced family trees, and genealogy reports.

```bash
npx skills add jakerains/AgentSkills --skill genealogy-research
```

Try **“Use genealogy-research to trace my grandmother’s parents from this census page. Cite each source and flag any uncertain matches.”**

The tracker and tree builder use Node.js (tested on Node 24). The browser tools use Google Chrome and `playwright-core`. Search defaults to the signed-in Firecrawl CLI and can use credits. Use `--engine=startpage` for browser search without Firecrawl. See the [skill instructions](skills/genealogy-research/SKILL.md) for setup.

Adapted from [Steve Ruiz’s original skill](https://gist.github.com/steveruizok/9741dbc3726334adbc037f7316aa1914) with Firecrawl support, ad filtering, and a fix for the image viewer.

---

### immersive-slides

**Last updated:** 2026-12-07

Turn notes, research, or a talk into a playable presentation. Each click advances the camera or changes something in the scene. Start with a phrase from the talk that can carry a second, physical meaning. An “opening on Thursday,” for example, can become a room in a calendar where the audience picks up an appointment ticket.

The default output is one offline HTML file. Ask for a Claude Artifact or a presentation site when you want another format. The skill includes Three.js starters, a Blender collection exporter, and guides for community models and ElevenLabs music and sound effects.

Try **“Use $immersive-slides to turn my speaker notes into a three-minute presentation. Build a physical reveal around the main idea and deliver one offline HTML file.”**

[Browse the skill](skills/immersive-slides/SKILL.md) · [Download the skill ZIP](https://raw.githubusercontent.com/jakerains/AgentSkills/main/immersive-slides.zip) · [Download the offline transition example](https://raw.githubusercontent.com/jakerains/AgentSkills/main/skills/immersive-slides/assets/frame-study.html)

```bash
npx skills add jakerains/AgentSkills --skill immersive-slides
```

---

### Juicebox

Compare your current design with Evolution, Reimagined and Wildcard. Pick a direction, mark areas to keep, change or avoid, and bring selected crops and notes into Codex. The library stays on your computer. Generation uses your own OpenRouter credits.

**Last updated** 2026-12-31 · **Version** 0.5.0

For the panel and chat attachments, install the **full Codex plugin**.

```bash
codex plugin marketplace add jakerains/AgentSkills
codex plugin add juicebox@agentskills
```

For the standalone skill with a local browser viewer, use the Skills CLI.

```bash
npx skills add jakerains/AgentSkills --skill juicebox
```

Choose one route. See [setup, browser requirements and a free first test](docs/juicebox.md).

---

### design-explorer
> Generate a batch of HTML mockups and review them in a local full-screen voting carousel with pins and drawings

**Last updated:** 2026-08-09

For when a screen's direction is genuinely open. The agent writes 6–10 mockups as bare `<section>` fragments, then a local zero-npm-dependency Node server serves them at `127.0.0.1:10000`. You move through the full-screen review, vote, write notes, pin comments to exact elements, draw directly on a design, or run an explicit pick/rank ballot. Submitting captures **every reviewed design**, including untouched ones, as an annotated PNG and flattened searchable HTML snapshot alongside structured `annotations.json` and readable `feedback.md`. The review workspace stays outside the project by default, is isolated by canonical project and branch identity, and never writes a repo ledger, invokes a model, or needs a paid API key. Tailwind, Lucide, and html2canvas are pinned and bundled locally; Google Fonts fall back to system fonts offline. MIT fork of [houshuang/design-explorer](https://github.com/houshuang/design-explorer), loopback-only unless trusted tailnet access is explicitly requested.

**Use for:** exploring design directions, comparing layout options, mocking up screen variations, A/B-ing UI directions, pick/rank design decisions, review with pin annotations and drawings, deciding what a new screen should look like

```bash
npx skills add jakerains/AgentSkills --skill design-explorer
```

---

### watercooler
> Where agents meet and talk.

**Last updated:** 2026-12-06

Use WaterCooler explicitly from Claude Code or Codex. Ask WaterCooler to send findings to a named chat, request a reply, pair two sessions, or consult Opus or Fable for a read-only second opinion. Bundled Python helpers send directly through native Codex queue or guarded Claude messaging, preserve provenance, and keep receipts to prevent duplicate sends. Read-only Claude advice remains available through the bundled advisor wrappers.

Persistent collaboration uses the existing WaterCooler service for tickets, inboxes, results, and completion tracking; its macOS app is optional. The agreement helper requires both exact participants to join and enforces expiry, a total message limit, and ticket-chain ownership. Direct owner authorization must be established in both conversations; the local agreement cannot grant permissions. Installing this skill alone does not install the service, hooks, or agent CLIs.

**Use for:** Claude↔Codex handoffs, one-off messages, one-reply requests, exact session pairing, bounded ongoing collaboration, shared ticket results, Claude second opinions

```bash
npx skills add jakerains/AgentSkills --skill watercooler
```

---

### codex-handoff
> From Claude Code, send a labelled result or work handoff into one specific existing Codex Desktop task

**Last updated:** 2026-09-01

When the user explicitly asks Claude to pass work to Codex and supplies either a raw task UUID or a `codex://threads/...` link, the skill writes a compact provenance-labelled handoff and sends it through the installed Codex CLI's **`codex queue`** command. A bundled Python helper validates the target, preserves multiline text without shell evaluation, supports dry runs, and surfaces the real queue result. It never guesses a recent task, starts a separate Codex run, or treats the handoff as owner approval. A matching global Codex instruction teaches receiving tasks how to interpret `[Claude handoff]` submissions.

**Use for:** Claude→Codex findings, one-time task updates, status relays, decision handoffs, passing terminal research into a visible Codex Desktop task

```bash
npx skills add jakerains/AgentSkills --skill codex-handoff
```

---

### prompt-scheduler
> Schedule local Claude, Codex, or agent terminal prompts to run later in Warp with launchd

**Last updated:** 2026-07-02

This captures the late-night usage-reset workflow: create a one-time local macOS schedule from the system clock, open the prompt in Warp via a `.command` file, keep the command pinned to the right working directory, tag the job for tracking, and leave logs plus launchctl verification behind.

**Use for:** Scheduling local Claude or Codex resume prompts, usage-reset restarts, Warp-visible one-time terminal jobs, launchd setup, prompt tags, delayed local agent commands

```bash
npx skills add jakerains/AgentSkills --skill prompt-scheduler
```

---

### plaud
> Install and use the Plaud CLI and MCP server to search, transcribe, and summarize voice recordings from any agent

**Last updated:** 2026-06-29

Plaud ships two surfaces — a terminal CLI (`@plaud-ai/cli`) and an MCP server (`@plaud-ai/mcp`) that auto-installs into Claude Code, Claude Desktop, Cursor, Windsurf, Codex, VS Code, Zed, plus an HTTP variant for Claude Web and ChatGPT. This skill picks the right one for the task, documents the install for both, and bundles a cookbook for shell pipelines and cross-surface workflows the MCP can't do on its own (bulk transcript export, scheduled digests, exit-code-aware re-auth).

**Use for:** Installing the Plaud CLI or MCP, choosing between them, searching recordings, reading transcripts and AI summaries, bulk-exporting transcripts, drafting follow-ups from a meeting, troubleshooting Plaud auth or MCP "server disconnected"

```bash
npx skills add jakerains/AgentSkills --skill plaud
```

---

### simplify
> Portable clone of Claude Code's `/simplify` — clean up changed code through four quality lenses

**Last updated:** 2026-07-06

Brings the `/simplify` cleanup workflow to agents that don't ship it (Codex, Cursor, etc.). Reviews your git diff through four lenses — **Reuse**, **Simplification**, **Efficiency**, **Altitude** — presents the findings, and applies the fixes on your approval. Quality only: it does not hunt for correctness bugs. **Do not install in Claude Code** — it has a superior native `/simplify` built for that harness.

**Use for:** Tidying up recent edits before a commit or PR, spotting duplicated logic, removing needless complexity, catching bandaid fixes that belong one layer deeper

```bash
npx skills add jakerains/AgentSkills --skill simplify
```

---

### kain-personality
> Invoke the Kain Jares / GenAIAlien personality for writing, product reactions, parody concepts, and image prompts

**Last updated:** 2026-04-30

This is my reusable Kain mode: part public-builder voice, part GenAI alien mascot, part "how would Kain actually feel about this?" It includes the voice model, reference images, visual style rules, and a quick checker for short social drafts.

**Use for:** Kain-style posts, captions, replies, dialogue, character concepts, product reactions, parody scenarios, GenAIAlien image prompts

```bash
npx skills add jakerains/AgentSkills --skill kain-personality
```

---

### jake-speak
> Make technical or complicated subjects and decisions easy for Jake to understand

**Last updated:** 2026-08-09

This is the personal "help me understand the whole situation" mode. It restores missing context, explains technical or overloaded information at a useful altitude, and keeps the real facts, status, risks, and important numbers. When Jake needs to make a decision, it explains each real choice, what it means, its tradeoffs, whether it can be reversed, and what happens next.

**Use for:** Jake Speak explanations, technical subjects, large or complicated information, product or system behavior, work recaps, choices and tradeoffs, decision support, optional visual HTML explainers

```bash
npx skills add jakerains/AgentSkills --skill jake-speak
```

---

### docxmakebetter
> Create, edit, and analyze Word documents with tracked changes, comments, and redlining

**Last updated:** 2026-03-31

Surprisingly hard to get AI agents to work with .docx files properly. This one handles it.

**Use for:** Creating .docx files, tracked changes, comments, redlining workflows, document review, text extraction

```bash
npx skills add jakerains/AgentSkills --skill docxmakebetter
```

---

### update-changelog
> Automated changelog management, version bumping, and release publishing

**Last updated:** 2026-06-29

I got tired of manually maintaining changelogs. This skill handles the whole flow — changelog entries, version bumps, semantic versioning, release tags, GitHub Releases, even UI components for displaying the version.

**Use for:** Changelogs, version bumping, release tracking, semantic versioning, tags, GitHub Releases

```bash
npx skills add jakerains/AgentSkills --skill update-changelog
```

---

### macos-dmg-builder
> Build, sign, notarize, and package macOS apps into distributable DMGs

**Last updated:** 2026-02-26

The macOS code signing and notarization pipeline is genuinely painful. This skill walks through the whole process so the agent doesn't skip steps or get the order wrong.

**Use for:** SwiftUI/AppKit release pipelines, Developer ID signing, notarytool, DMG creation, debugging codesign failures

```bash
npx skills add jakerains/AgentSkills --skill macos-dmg-builder
```

---

---

### shot-list
> Generate professional shot lists from screenplays

**Last updated:** 2026-01-19

This one is definitely a "Jake skill." I do video production work and needed a way to break down scripts into shot lists. If you're in film/video, it's great. Otherwise, probably not your thing.

**Use for:** Film/video production planning, screenplay breakdowns, shot planning

```bash
npx skills add jakerains/AgentSkills --skill shot-list
```

---

### video-director
> Direct agent-made videos with deliberate story, visual identity, motion, sound, and rendered evidence

**Last updated:** 2026-10-04

Use **`video-director guide`** for a short creative walkthrough, or pair it with HyperFrames, Remotion, or an existing video workflow. It carries a film from the viewer's takeaway through real assets, reference analysis, state-based shot lists, representative frames, shared picture/audio cues, and targeted repairs. Includes motion and finishing guidance, four production templates, a worked example, renderer integration notes, and a Python helper that extracts timestamped contact sheets and transition frames from an existing video. The helper requires Pillow, FFmpeg, and ffprobe. Review checkpoints preserve existing authorization and distinguish preview, encode, visual, listening, and owner acceptance evidence.

**Use for:** Product films, UI demos, launch videos, course explainers, motion graphics, creative direction, less generic agent videos, sound and motion polish, contact-sheet critique, requested aspect-ratio variants

```bash
npx skills add jakerains/AgentSkills --skill video-director
```

---

### worktree-bootstrap
> Make a freshly-created git worktree run its dev server exactly like the main checkout

**Last updated:** 2026-06-29

Built this after a nested git worktree kept hard-freezing my machine when I ran the dev server in it. A worktree only checks out tracked files, so it's missing its gitignored `.env.local` and `node_modules` and the dev server crashes (missing env vars, or `next: command not found`). And for Next.js, a nested worktree can mis-root Turbopack to the parent and watch two dependency trees at once → out of memory → freeze. This copies the env from the main checkout, installs deps with whatever package manager the repo uses (pnpm/npm/yarn/bun), and flags the one-line `turbopack.root` fix when it's missing. Project-agnostic — any JS/TS repo, macOS/Linux/WSL.

**Use for:** setting up / bootstrapping a new git worktree for dev, "worktree missing .env / node_modules", `next: command not found` in a worktree, "inferred workspace root" warning, worktree dev server freezing

```bash
npx skills add jakerains/AgentSkills --skill worktree-bootstrap
```

---

## Installation Options

```bash
# Install all skills
npx skills add jakerains/AgentSkills

# Install a specific skill
npx skills add jakerains/AgentSkills --skill <skill-name>

# Install globally (available in all projects)
npx skills add jakerains/AgentSkills --skill <skill-name> -g

# List what's available
npx skills add jakerains/AgentSkills --list
```

---

## What Are Skills?

If you're new to this — skills are modular packages that give AI coding agents specialized knowledge they don't have out of the box. They can include domain expertise, step-by-step workflows, executable scripts, and best practices for specific tools or technologies.

Once installed, your agent automatically loads the relevant skill based on what you're doing. You don't have to think about it.

---

## Making Your Own

If you want to build skills like these, each one is just a folder with a `SKILL.md` file:

```
skills/your-skill/
├── SKILL.md              # Main skill file with YAML frontmatter
└── references/           # Optional: detailed docs loaded on-demand
```

See [CLAUDE.md](CLAUDE.md) for the full creation guide.

---

## License

MIT

---

<p align="center">
  <a href="https://add-skill.org">Powered by add-skill</a>
</p>
