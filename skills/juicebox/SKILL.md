---
name: juicebox
description: Use when the user asks for Juicebox, Juice 1 via OpenRouter, or a Juicebox comparison, redesign, design review or export. Inspect the active project, capture its current screen, compare Evolution, Reimagined and Wildcard, and work from approved selections. Exploration and capture-only requests never authorize paid generation.
---

# Juicebox

Open the [bundled workflow](scripts/juicebox/skills/juicebox/SKILL.md) for the requested operation. Use the connected Juicebox MCP when available. The standalone skill also includes the local runtime. Resolve all paths below from this skill directory, and keep the current project as the design target.

- Run `node scripts/check.mjs` for an offline setup check. Use Node 22.15 or newer. To install the matching browser when needed, run `npx --yes playwright-core@1.66.1 install chromium --only-shell` with the user's authorization. Alternatively use an existing Chromium executable via `JUICEBOX_CHROME`.
- Without an MCP connection, pass a JSON object on stdin to `node scripts/juicebox/src/run.mjs TOOL_NAME`. Example for the library in a POSIX shell, `printf '{}' | node scripts/juicebox/src/run.mjs list_generations`. For a browser review use `compare_generations` with an optional `ids` array and open its one-time local URL. Keep these URLs private. A standalone skill cannot attach context directly to the Codex composer.
- Ask for the user's OpenRouter key to be configured locally via `OPENROUTER_API_KEY` in the worker environment or the matching macOS Keychain entry. Never request the secret in chat. Never assume the account from an unrelated OpenRouter connection is used.
- Browsing saved work and preparing Current are free. Only generate on a direct request. One redesign submits three paid requests. Explain what will leave the computer, honor cost limits and confirm permission for private screenshots. Keep the project unchanged until implementation is requested.
