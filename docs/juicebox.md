# Juicebox

Juicebox compares your current screen with three Juice 1 redesigns through OpenRouter. Choose the **Codex plugin** to pin details, draw selections and attach crops and notes directly to a conversation. Choose the **standalone skill** for an agent that can run local commands and open a browser.

Install just one copy per agent. If you already use `juicebox@juicebox-local` in Codex, keep that installation or disable it before switching marketplaces. Both use the same local library by default.

## Full Codex plugin

Use a Codex version with plugin support and Node.js 22.15 or later on the host's PATH. Run these commands to install from GitHub.

```sh
codex plugin marketplace add jakerains/AgentSkills
codex plugin add juicebox@agentskills
```

If you already have a local checkout, run `codex plugin marketplace add "$PWD"` from its root in place of the first command.

Open a new Codex thread and ask **“Open Juicebox and show my saved designs.”** An empty library on a new computer is expected. A supported host can show the interactive panel. Use the local browser viewer to interact with the live HTML.

## Standalone skill or Claude Code

To preview the skill without installing it, run `npx skills use . --skill juicebox` from the checkout. This prints the instructions and a temporary directory with the bundled files.

To install the standalone skill from GitHub, run this in the project you want to work on. For a local checkout, substitute `.` for `jakerains/AgentSkills` from the repository root.

```sh
npx skills add jakerains/AgentSkills --skill juicebox
```

The [skill](../skills/juicebox/SKILL.md) includes the runtime. It can prepare a screen, generate designs on request, open the local viewer and export files. Direct Codex chat attachments require the full plugin. A viewer link works once on the same computer and expires after five minutes. Ask for a new link if necessary.

Claude Code users can also select **juicebox** from the `agentskills` plugin marketplace. This option includes the workflow and a local MCP server. In a host without panel support, ask for the browser comparison.

## Check setup without spending credits

Use Node.js 22.15 or later. For captures and rendering, point `JUICEBOX_CHROME` at a local Chromium executable or install the matching headless browser once.

```sh
npx --yes playwright-core@1.66.1 install chromium --only-shell
```

From the AgentSkills checkout, run `node skills/juicebox/scripts/check.mjs`. From the installed standalone skill directory, run `node scripts/check.mjs`. The check verifies the packaged files and renders a local test page without using OpenRouter.

In a project with a running local preview, try this first.

> Use Juicebox to prepare a redesign of the current screen. Capture only. Show me the desktop and phone versions before spending anything.

Review **Current** for private information and loading states. For a paid run, ask for **Evolution**, **Reimagined** and **Wildcard**. In Codex, mark areas to keep, change or avoid and attach the selected notes. If the host declines an attachment, retry or copy it from the panel. Selecting a direction leaves the project untouched until you ask for implementation.

## Credits and local data

- Opening the library, comparing saved designs and preparing Current are free. Generating a redesign submits **three paid requests**. Charges vary.
- For generation, set `OPENROUTER_API_KEY` in the environment that launches Juicebox. On macOS, a login Keychain generic password with service `OPENROUTER_API_KEY` and your login username as the account also works. Restart the local Juicebox worker after changing credentials. Never paste your key into chat.
- Generation sends the brief and any approved reference images through OpenRouter. You can ask for brief-only directions. Only attach material to chat that you want the agent to see.
- The package includes a demo and no personal library or API keys. The default library lives in `~/Library/Application Support/Juicebox` on macOS or `~/.local/share/juicebox` elsewhere. Set `JUICEBOX_HOME` to choose another directory.

## Refresh the distribution

Maintainers build Juicebox in its source checkout with `npm run build`. Match the version in the Claude plugin manifest, marketplace listing and README to the source build. From AgentSkills, refresh and verify the generated bundle.

```sh
node scripts/sync-juicebox.mjs --write /path/to/juice1
node scripts/sync-juicebox.mjs --check /path/to/juice1
node skills/juicebox/scripts/check.mjs
```

The [exporter](../scripts/sync-juicebox.mjs) verifies the source package hashes, keeps the runtime and panel, strips unused Playwright development tools, and collects dependency notices. The generated [build record](../skills/juicebox/scripts/juicebox/build.json) includes the source build ID and hashes for the distributed files. Make changes in the source or exporter before refreshing. The Codex marketplace and standalone skill share this one bundle.
