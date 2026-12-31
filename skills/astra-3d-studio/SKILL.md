---
name: astra-3d-studio
description: "Build photorealistic 3D scenes, walkable browser worlds, games, or cinematics with AI coding agents. Use when running Three.js + WebGPU + TSL, Blender 5.2 MCP, Unreal Engine 5.9 MCP, or custom C++ ray tracers; setting up a deterministic render-look-fix screenshot harness with Playwright and FFmpeg; writing location-scout 3D briefs; splitting 3D scenes across parallel subagents; steering multi-hour Persistent mode runs with director notes and a second-model critic; or generating 3D props, rigged characters, or VFX via fal, Higgsfield, or Tripo."
metadata:
  author: "Jake Rains (adapted from @0xMovez)"
  version: "1.0.0"
  source: "https://x.com/0xMovez/status/2133949526553567667"
---

# Astra 3D Studio

Run a 3D production as a small studio. One lead coding agent writes the scene, renders frames, looks at the pixels, and fixes what looks fake. Engine desks and asset suppliers do the heavy work. A second model critiques the picture.

Use the models the user already has selected. The course defaults are GPT-6.3 Astra for the lead Persistent run and Gemini 4 Neon for the brief brainstorm and the critic.

## Operating sequence

Follow this order on a new build. Skip a desk only when the chosen stack does not use it.

1. Pick the stack from the engine matrix.
2. Install and verify only the desks that stack needs.
3. Build the render-look-fix harness and prove it on a test cube.
4. Write the location-scout brief, including the time budget.
5. Agree dimensions, material slots, and pivot names, then split file owners.
6. Block out the scene and capture the six proof stills.
7. Steer with director notes, a CG-tell hunt, and a camera pass.
8. Run the second-model critic and paste the list back as a steer.
9. Package the build and report only measured numbers.

For a first evening, follow the two-hour checklist in [references/prompt-templates.md](references/prompt-templates.md) instead of inventing a shorter path. The checklist still starts with the harness.

## 1. Studio architecture

Keep the desks separate. The lead walks between them. A single "make a 3D game" prompt skips the loop that makes the pixels look real.

| Desk | Role |
| --- | --- |
| Lead coding agent | Writes the scene, scripts, and harness. Renders test frames, critiques them, and iterates. In Codex this is Persistent mode (`∞`, `/persistent`, or `/goal`). |
| Real-time desk | Three.js with WebGPU and TSL for scenes that ship as one HTML file or a static site. The studio map targets Three.js r187. |
| Film desk | Blender 5.2 through `bpy` and MCP for heavy geometry, rigs, path-traced bakes, and Cycles renders. |
| World desk | Unreal Engine 5.9 through Unreal MCP for open worlds, MetaHumans, Nanite, and Lumen-class lighting. |
| Asset suppliers | fal, Tripo, and Higgsfield for reference images, textures, hero meshes, rigged characters, and sound. |
| Critic | A second model that watches a capture and lists what breaks the illusion. |

The lead owns integration, the clock, and the proof folder. A desk owns its own files and returns stills. The critic returns a ranked list and does not edit the scene.

Install and wire a desk only when the chosen stack needs it. Commands, ports, and companion-repo scripts live in `references/setup-and-mcps.md`.

## 2. Choose the engine before the scene

Pick one primary stack from the matrix. Start in Three.js. Move to Blender when geometry gets heavy, and to Unreal when people must move like people. Use the C++ no-engine path for a film that can spend minutes per frame.

| Stack | Choose it when | Deliver |
| --- | --- | --- |
| 1. Pure Three.js, one HTML file | A browser game or walkable scene anyone can open | One offline HTML file or a static site. Keep a single-file build under 15 MB when that is the ship target. |
| 2. Three.js plus a custom engine | The real-time scene needs custom multi-bounce GI, GLSL or HLSL materials, HDR, or volumetrics | Three.js owns the camera and GPU buffers. C++ or C# owns the expensive shading. Still measure frame rate. |
| 3. Blender 5.2 Cycles film | The deliverable is a shot, not a game | Re-runnable Python layers, Eevee checkpoints, a Cycles film pass, and GLB heroes for Three.js. |
| 4. Unreal Engine 5.9 | An open world with characters, Nanite hero props, and sequencer cinematography | A playable level plus viewport evidence and `stat unit` numbers. |
| 5. Agent-native engine | Deterministic simulation and fast launches matter more than an existing DCC. Talos is the reference example. | That engine's build, with the same render-look-fix evidence. |
| C++ no-engine | A cinematic, every mesh and sound must come from code, and nothing has to run at 60 fps | Offline frames, FFmpeg video, and an editable C++ project. |

If people need to walk around inside the result, use Stack 1, 2, or 4. A project may use Three.js for the walkable world and an offline path for the trailer. Name the primary stack in the brief.

Stack 2 keeps the browser or the native window playable. The custom engine is the shading path, not a reason to skip the harness. Stack 5 still has to produce the same proof stills.

Unreal 5.9 web export is Experimental, needs a source build, and uses the mobile renderer. For a browser deliverable, ship Three.js and keep Unreal for the open world.

Execution detail for Blender, the asset desk, Unreal, and C++ is in `references/engine-pipelines.md`.

## 3. Build the harness before any scene

The lead can only fix what it can see. Set up the render-look-fix harness and prove it on a test cube before modeling the location. Paste the harness kickoff from `references/prompt-templates.md`.

Require all of the following:

1. A dev server with a local URL.
2. One deterministic time value `t`. Every wave, vehicle, character, camera, and light animation reads `t`. The same `t` must produce the same frame after a seek, a replay, or a fresh load. Seed every random stream. Do not read the wall clock for motion.
3. A headless capture command: Playwright driving Chromium with WebGPU. Capture six stills at `t` = 0, 5, 12, 20, 30, and 40 seconds. Write them to `/proof/<pass>/`.
4. An offline 4K export. Step `t` one frame at a time, accumulate several samples per frame for motion blur, and mux audio with FFmpeg. Laptop frame rate does not limit the export.
5. A rollback rule. Keep the last good pass. When a pass looks worse, restore that pass and change a smaller thing. Compare before and after at the same `t`.
6. For a game, lock the camera path and record inputs, camera pose, and field of view per tick. Replay the same take after a lighting change. Give effects such as rain their own random stream so they cannot move gameplay events.

Proof layout:

```text
/proof/01-cube/          six stills from the harness test
/proof/02-blockout/      wide, eye-level, and close-up
/proof/03-clay/          shapes and light, before materials
/proof/04-final/         the same cameras after the look pass
/proof/assets/           clay and final stills for each generated prop
/proof/qa.md             Review owner issues, with frame paths
```

Number passes upward. Never overwrite the last good pass. A fix is accepted only when the same `t` is re-rendered and the new still is better.

Run the cube once. Show the six stills and the export command. If the stills change when the same `t` is captured twice, stop and fix determinism before any scene work.

The companion workshop already implements `?t=` and `?pass=clay|wire` for Three.js studies. Use it when the user wants that scaffold. A fresh project still needs the same query contract: time selects the frame, and the pass switch selects clay, wireframe, or final.

When a film is drawn by a script plus a small offline renderer, preview a handful of named frames during critique. A command shaped like `python film.py --preview 36 201 326 442 565 710` lets the lead judge six stills without encoding the whole picture on every pass.

## 4. Write a location-scout brief and split the files

Describe the place in the words an architect, cinematographer, or naturalist would use. Research the real craft, materials, and weathering before placing geometry. Leave shader names, node names, and polygon budgets out of the brief so the lead can choose the math.

A brief that says "bloom, planar reflections, 200k triangles" boxes the lead into one implementation. A brief that says "wet tiles, low sun through a broken roof, light landing on a wall the sun never touches" gives the lead a place to match.

Write four blocks:

- **SETTING** — the place, the objects, the materials, and the physical evidence of time.
- **LIGHT** — time of day, color temperature, practical sources, and what the light has to reveal on a second surface.
- **CAMERA** — where a person stands, lens character, and how the body moves.
- **WORKFLOW** — references to fetch, the render-look-fix loop, the quality bar, and the file owners.

Put the time budget in the last line. Examples and a blank four-block sheet are in `references/prompt-templates.md`.

Before the split, the lead writes down:

- Units and axes: metres, +Y up, +Z front.
- The support surface, usually y = 0.
- Material slot names shared by Model and Finish.
- Pivot names Motion will pose.
- The five cameras that every merge will re-render.

Split the scene across parallel subagents only after that agreement. Each owner writes only its own files.

| Owner | Files | Duty |
| --- | --- | --- |
| Lead | `BRIEF.md`, `main.js`, `stage.js` | Integrate the model. Keep the camera, framing, and capture working. |
| Model | `geometry.js` | One group, metres, +Y up, +Z front. Support surface at y = 0. |
| Finish | `materials.js` | Only the material names agreed with Model before the split. |
| Light | `lighting.js` | Return the camera target, eye, and field of view. |
| Motion | `motion.js` | `pose(subject, seconds)` returns the same transforms after a seek, a replay, or a fresh load. |
| Review | `qa.js`, `QA.md` | Measure the subject and inspect real frames. Write issues. Do not fix them. |

Handoff line for the lead: "Agree on dimensions, material slots and pivot names before splitting the work. Check three passes and a narrow phone view. Record evidence in QA.md."

Merge on a fixed interval. The course lead prompt uses 30 minutes. Each merge re-renders the same angles, including a narrow phone view, and routes each fix to the file owner. A returned still is the handoff. Code with no still is not a finished layer.

A layer list such as renderer, architecture, props, textures, and camera is allowed. File isolation is required either way. The lead kickoff prompt is in `references/prompt-templates.md`.

## 5. Steer a Persistent run with a clock

Put the deadline in the brief. A multi-hour Persistent run paces itself to that clock. Check in twice:

1. At 15–20 minutes, open the local URL and judge the blockout framing before shaders get expensive.
2. Immediately before the final export, scrub close-up stills at 4K.

Write director notes in plain language. A usable note names the subject, the frame or the camera, and the change:

```text
Keep the camera and exposure fixed. Change the sunlit floor from blue to
red and recompute the bounced light. Show me the shaded wall with the floor
out of frame.
```

Ask for a progress still often enough to catch a wrong direction while the run can still turn around. Ambition in the brief is fine. Silence for the whole clock is not.

Use these passes on a schedule, as their own prompts from `references/prompt-templates.md`:

- **CG-tell hunt.** Pause features. List floating objects, repeating textures, perfect edges, uniform roughness, light with no second bounce, and scale errors. Fix the worst ones and show the same frames before and after.
- **Camera over shaders.** Keep the assets and lights. Move the camera to where a person would stand before changing any material. Eye height 1.6 m is the course default for a standing adult.

Then run the second-model critic. Hand it a screen recording or the proof stills. Ask for the ten breaks that hurt the illusion most, each with a timestamp, what is visible, and what a real camera or a real place would show. Require no code and no shader names. Paste that list back into the lead thread as a steer. The lead fixes. The critic does not edit the scene.

A long build is allowed to take many prompts. Record the prompt count and the hours in the ship notes. Do not describe a multi-session build as a single shot.

## 6. Asset desk and approval gates

Build architecture, water, and light in code. Call suppliers for faces, cloth, and organic hero props. Treat fal, Higgsfield, and Tripo as vendors with a receiving desk: generate, reject bad meshes, place at real scale, and render clay plus final into `/proof/assets/`.

Stop and ask the user before spending paid credits on fal, Higgsfield, Tripo, or a cloud GPU render such as renderboy.dev. Put the approved cap in the prompt (`N` credits or a dollar limit). Spend nothing above that cap. The Tripo character route asks for approval at every paid step. Keep that gate even when a companion skill offers to continue.

Before a long Blender MCP run, save the open `.blend` or set `BLENDER_MCP_SAFE_MODE=1`. Do both when the file already holds work the scripts cannot regenerate. `execute_blender_code` runs Python in the live scene.

Reject a generated mesh that has melted details, open holes, or baked-in lighting. Retry once from a cleaner reference, then show the user. Keep the reference image, the mesh, and both stills together so a later pass can see why the prop was accepted.

Pipeline order and the Tripo rig settings are in `references/engine-pipelines.md`.

## 7. Package only what you measured

For a browser build, the last turn is the ship prompt in `references/prompt-templates.md`. Require:

- One offline HTML file under 15 MB, plus a static-site folder.
- A 20-second trailer rendered from a recorded run, free of menus, cursors, and browser chrome.
- `ffprobe` output for duration, frame count, and audio. When the brief names an encode, match it. The course trailer prompt uses H.264, `yuv420p`, AAC, and fast start.
- A README with controls, GPU requirements, and rebuild steps.
- A `tests/` check that replays a saved run from the same seed and gets the same poses.
- Frame rate measured at 1080p on the machine that built it, written as a number in the README.

Verify the trailer before calling it done:

```bash
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,nb_frames,avg_frame_rate -of default=noprint_wrappers=1 trailer.mp4
```

Report triangle counts, seconds per frame, and the frames you trust least when the renderer is offline C++. Leave any claim you did not measure out of the README, the trailer, and the chat summary. "60 fps" is a target until the 1080p measurement is written down.

Keep these artifacts with the build:

- The brief, including the time budget and the chosen stack.
- `/proof/` stills for the cube, the blockout, clay, and the accepted final.
- The replay log: seed, inputs, camera pose, and field of view.
- `ffprobe` output for the trailer and the measured 1080p frame rate.
- A spend note for any approved fal, Higgsfield, Tripo, or cloud GPU charge.

A ship review reads those artifacts. A summary that cannot point at a still, a probe, or a measurement is incomplete.

## References

Read one reference when that work starts. They do not depend on each other.

- **Installing the studio.** Read [references/setup-and-mcps.md](references/setup-and-mcps.md) before enabling Persistent mode, installing the Playwright/FFmpeg kit, connecting Blender 5.2 MCP or Unreal Engine 5.9 MCP, logging into fal or Higgsfield, cloning `github.com/0xCodez/astra-3d-studio`, or adding the day-one companion skills.
- **Executing a stack.** Read [references/engine-pipelines.md](references/engine-pipelines.md) when building Blender script layers, ordering fal/Tripo/Higgsfield/LTX assets, blocking out an Unreal 5.9 level, or writing a C++ renderer with no game engine.
- **Words to paste.** Read [references/prompt-templates.md](references/prompt-templates.md) for the harness kickoff, location-scout examples, lead split, director notes, critic prompt, engine prompts, the 12 course prompts, and the two-hour first-evening checklist.
