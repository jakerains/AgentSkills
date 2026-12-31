# Setup and MCPs

Install only the desks the chosen stack needs. Confirm each tool with the verification command in its section before the lead starts a scene. A successful login is not permission to spend paid credits.

## Table of Contents

- [Codex Persistent mode](#codex-persistent-mode)
- [Local render kit](#local-render-kit)
- [Blender 5.2 LTS and MCP](#blender-52-lts-and-mcp)
- [Unreal Engine 5.9 and Unreal MCP](#unreal-engine-59-and-unreal-mcp)
- [fal MCP](#fal-mcp)
- [Higgsfield MCP](#higgsfield-mcp)
- [Companion repo](#companion-repo)
- [Day-one companion skills](#day-one-companion-skills)
- [Safety defaults](#safety-defaults)

## Codex Persistent mode

Update the ChatGPT desktop app or the Codex CLI.

1. Open Settings → General → Persistent mode. The setting adds an `∞` button next to the model picker.
2. Select the lead model the user chose. The course default is GPT-6.3 Astra.
3. Press `∞` before sending the brief. One request can run for up to 24 hours.
4. In the CLI, `/persistent` or `/goal` starts the same long run.

Put the time budget in the last line of the brief. Persistent mode paces the run to that budget; it does not replace the two director check-ins.

## Local render kit

The lead needs Node to run the scene, Playwright with Chromium and WebGPU to capture stills, FFmpeg to stitch frames, and `uv` for the Blender MCP installer.

macOS:

```bash
brew install node ffmpeg uv
npx playwright install chromium
```

Windows:

```bash
winget install OpenJS.NodeJS Gyan.FFmpeg astral-sh.uv
npx playwright install chromium
```

Verify:

```bash
node -v && ffmpeg -version | head -1 && uv --version
```

On Windows, run the equivalent version checks if `head` is unavailable. Playwright Chromium must be present before the harness kickoff. The capture command launches that browser headless with WebGPU and writes `/proof/<pass>/`.

## Blender 5.2 LTS and MCP

Install Blender 5.2 LTS from blender.org. Then register the MCP server and the add-on:

```bash
codex mcp add blender -- uvx mcp-for-blender
uvx mcp-for-blender install-addon
```

One-line installer that locates Codex:

```bash
curl -LsSf https://www.mcp-for-blender.com/install.sh | sh
```

The add-on starts its server when Blender opens. Codex then sees tools such as `get_scene_info` and `execute_blender_code`. `execute_blender_code` runs Python in the live Blender session.

Before a long run, save the open file or set `BLENDER_MCP_SAFE_MODE=1` to block risky scripts. Prefer both when the file already contains work the scripts cannot regenerate.

```bash
export BLENDER_MCP_SAFE_MODE=1
```

On Windows, set the same environment variable in the shell that launches Codex. Restart the session after changing it so the MCP process inherits the value.

Confirm the connection by asking for the current scene info with Blender open. If the server is down, the add-on did not start with the editor.

## Unreal Engine 5.9 and Unreal MCP

Unreal Engine 5.9 shipped on 10 December 2026 with an Experimental Unreal MCP that launches with the editor. Disk space is the main local cost.

Connect Codex:

1. Edit → Plugins. Enable Unreal MCP (on by default) and All Toolsets. Restart the editor.
2. Edit → Editor Preferences → Agentic Workflows → Model Context Protocol. Leave Auto Start Server on, port 8000, path `/mcp`.
3. Under MCP Client, pick Codex and press Generate Client Config, or run the console command below.
4. Start Codex from the project folder and ask which actors are selected.

Unreal console:

```text
ModelContextProtocol.GenerateClientConfig Codex
```

That command writes `[mcp_servers.unreal-mcp]` to `.codex/config.toml`. The write happens once.

Or add the server from a terminal:

```bash
codex mcp add unreal-mcp --url http://127.0.0.1:8000/mcp
```

The server is loopback-only and has no authentication. Keep port 8000 on the local machine. Tool calls run one at a time on the game thread; do not issue parallel Unreal MCP calls.

Headless Python bridge from the companion workshop, for a map that can be planned without the editor open:

```bash
python3 -B adapters/unreal/bridge.py plan --full
python3 -B adapters/unreal/bridge.py discover
python3 -B adapters/unreal/bridge.py build --out "$(mktemp -d)/map" --run --glb
```

- `plan --full` lists every actor and finish. It is read-only.
- `discover` finds the installed editor and does not launch it.
- `build --run --glb` builds the map in a fresh content-only project through an editor commandlet and exports GLB.

Run these from the companion repo root after `npm ci`. Unreal itself is optional for the Three.js studies and required for this bridge.

## fal MCP

fal covers images, video, 3D, and audio behind one sign-in.

```bash
codex mcp add fal --url https://mcp.fal.ai/mcp-relay
codex mcp login fal
```

Inside the Codex CLI, `/plugins` → fal is the same connection.

Ask the user before the first paid generation. Record the approved spend cap in the prompt. Do not treat a successful login as permission to spend.

## Higgsfield MCP

Higgsfield is a second asset desk for image, video, and 3D models. The course notes the plugin in OpenAI's marketplace at v1.2.1.

```bash
codex mcp add higgsfield --url https://mcp.higgsfield.ai/mcp
codex mcp login higgsfield
```

Or `/plugins` → Higgsfield. The same spend gate applies: stop and ask before credits are used.

## Companion repo

`github.com/0xCodez/astra-3d-studio` is an agent-ready workshop. Geometry, procedural materials, light, motion, and sound are made in code. The repo does not call a model. Hand its brief to Codex, T3 Code, Claude Code, or another coding agent.

```bash
git clone https://github.com/0xCodez/astra-3d-studio.git
cd astra-3d-studio
npm ci
npm run doctor
npm run dev
```

`npm run doctor` reports what it found: Node, Three.js, a capture browser, Blender, and Unreal. Only Node is required. Blender and Unreal are optional.

`npm run dev` opens five studies. Each study has Final, Clay, and Wireframe views and an Open in 3D action:

| Study | Subject | Stack |
| --- | --- | --- |
| Meridian No. 7 field lens | Optics and materials | Blender Cycles, then GLB |
| Vesper opal lamp | Light | Three.js |
| Valley Station bell | Physics and sound | Three.js and Web Audio |
| Meridian silk standards | Cloth and motion | Three.js |
| Brass gallery | Scene assembly | Unreal Engine 5, then GLB |

Turn an idea into a scene:

```bash
npm run brief -- "A brass tide dial with a blue enamel face and a turning moon" --slug tide-dial
npm run dev
npm run render -- work/tide-dial --out ../tide-dial-proof
```

`npm run brief` writes `work/tide-dial/BRIEF.md` with a calibration gyroscope and a review checklist. Every Three.js scene is deterministic: `?t=1.5` always returns the same frame, and `?pass=clay|wire` switches the pass (`?pass=clay` or `?pass=wire`). `npm run render` writes all three passes at the same time code. That render is the eyes step already built.

## Day-one companion skills

Install a companion skill only when the user wants that route. Start a new session after installing, or Codex will not see the skill. Call a skill by name in the prompt, for example `Use $blender-cinematic-loops to…`.

OpenAI Game Studio plugin (Three.js, React Three Fiber, Rapier, glTF, playtest):

```text
/plugins → Game Studio
```

Amir Mušić's anime game builder:

```bash
git clone https://github.com/amirmushichge/anime-game-builder.git .agents/skills/anime-game-builder
```

`blender-cinematic-loops`: download the release and unzip it into `.agents/skills/`.

Meng To's character pipeline (Tripo, rig, Three.js):

```bash
npx skills add https://github.com/MengTo/Skills --skill image-to-rigged-character
```

Run that install only when the user asks to install the companion skill. It is separate from adding `astra-3d-studio` to a skills library.

## Safety defaults

- Ask before any fal, Higgsfield, Tripo, or cloud GPU charge, including renderboy.dev.
- Save the Blender file or set `BLENDER_MCP_SAFE_MODE=1` before a long MCP run.
- Keep Unreal MCP on loopback. Do not add auth workarounds or expose port 8000.
- Prove the local render kit with the version command and a test-cube capture before a multi-hour run.
