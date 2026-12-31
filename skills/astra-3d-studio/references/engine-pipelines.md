# Engine pipelines

Use this file after the stack is chosen and the harness has produced a test capture. Each pipeline ends in inspectable frames. A pass that cannot be screenshotted is not finished.

## Table of Contents

- [Blender 5.2 script layers](#blender-52-script-layers)
- [Asset desk](#asset-desk)
- [Unreal Engine 5.9](#unreal-engine-59)
- [C++ no-engine path](#c-no-engine-path)

## Blender 5.2 script layers

The lead writes Python that builds the scene, renders it, looks at the render, and edits the script. It does not drag vertices. A district stays editable because the whole build is a file that can be rerun.

Put scripts in `/blender/`, one script per layer: terrain, architecture, props, people, lights, camera. Every script must be re-runnable from an empty file. Use real metres. Nothing floats. Nothing intersects.

Checkpoint order:

1. After each layer, render three views at 960 px in Eevee: wide, eye-level, and close-up. Save them to `/proof/`.
2. Show clay with no materials before any texture work.
3. For the same frame, save wireframe, clay, and final.
4. When the look is locked, export hero assets as GLB for Three.js.
5. Render the film pass in Cycles.

Send the clay stills first. Do not spend a Cycles film pass on shapes that failed clay.

Seamless loops, when `$blender-cinematic-loops` is available or the brief asks for a loop:

1. Render a low-resolution motion test and wait for notes.
2. Render one frame more than the loop length. The published recipe renders 73 frames, compares the first and last, and exports 72.
3. Confirm the exported duration with `ffprobe`. 72 frames at 24 fps is 3 seconds. If the brief asks for six seconds at 24 fps, scale the frame count and still drop the duplicate closing frame.
4. Deliver the editable Blender scene, a clean MP4, and a wireframe reveal.

Heavy Cycles renders can stall a laptop. Cloud GPU time, including renderboy.dev, is a paid step. Ask the user and record the cap before renting anything. Keep the `.blend` saved, or `BLENDER_MCP_SAFE_MODE=1` set, for the whole run.

Paste the layered-scene prompt and the loop prompt after the MCP connection is confirmed.

## Asset desk

Pure code covers architecture, water, and light. Faces, cloth, and organic hero props go through suppliers. The lead orders the asset, rejects a bad result, places it at real scale, and renders clay plus final.

Game-prototype checklist from the course:

- Images for reference and textures.
- Video for reference and animation guidance.
- 3D generation for complex hero assets.
- Audio models for music and sound effects.

fal can supply all four behind one MCP login. Ask before spending. One published GTA-style test spent a bit over $150 on fal, including video-to-animation experiments. Use that only as a reminder to set a cap, never as a budget to assume.

### Tripo characters and hero meshes

The documented character route:

1. Generate the look with Tripo H3.5.
2. Rebuild clean quads with Smart Mesh P2.0 when the generated mesh is too dense or irregular.
3. Rig as Humanoid with a 65-bone Mixamo skeleton. The course price is 20 credits. Ask before that charge.
4. Export GLB with "Animation stay in Place".
5. Preview the rig in Three.js before the character enters a game or an Unreal level.

Ask the user to approve every paid step. The `image-to-rigged-character` skill writes this route down; still stop at the credit gate.

A hero prop can travel through four tools: a fal reference image, a Tripo H3.5 mesh study, a Blender rebuild into separate mesh objects, then an Unreal camera path. Keep the triangle count and the Blender object list in the proof notes. Do not import a study mesh as the final hero when the brief needs clean parts.

Props from a picture follow the same hop: count the real details in the reference, solve scale, generate the mesh, clean it in Blender, and place it in the engine that owns the shot.

### Higgsfield

If the Higgsfield MCP is connected, the picture-to-mesh hop is one tool call.

1. For each prop in `/refs/props/`, generate a clean product-style reference image.
2. Call `generate_3d` from that image, or block out a set in Scene Builder 3D.
3. Reject any mesh with melted details, open holes, or baked-in lighting. Retry once with a cleaner reference.
4. Download the GLB. Place it in Blender at real scale.
5. Render clay and final at 960 px. Add both stills to `/proof/assets/`.
6. Stop and ask before spending more than the approved credit cap.

Scene Builder 3D can return a `.blend`. Pull that file into the local Blender session and keep building on it. Save the file before the next MCP script.

### LTX-2.5 VFX on black

For a short effect such as an explosion:

1. Ask before the paid generation. The course example was about $1 for two takes on LTX-2.5.
2. Generate the effect on pure black so the plate can be keyed.
3. Cut the clip into a sprite sheet.
4. Drive a real scene light from each frame's brightness so the flash lights the set.
5. The source course names this method and does not include the video prompt. Write a black-background prompt that matches the shot, or ask the user for the prompt. Do not invent a prompt and attribute it to the course.

## Unreal Engine 5.9

Confirm the Unreal MCP connection before the kickoff. The toolsets cover actors, Blueprints, materials, MetaSounds, PCG, Niagara, Sequencer, profiling, and automation tests. The lead can see viewport screenshots.

Limits to respect:

- The MCP is Experimental.
- It listens on loopback only and has no authentication.
- Tool calls are serialized on the game thread.

Build order:

1. Block out the level with simple meshes.
2. Take viewport screenshots from the player start, a high wide, and a close-up.
3. Wait for the user's notes before hero detail.
4. Hero props: generate a reference with fal, mesh with Tripo, clean in Blender, import as Nanite. Each paid hop needs approval.
5. Characters: MetaHuman with GASP locomotion for walking and running. Custom animations stay custom. Do not add external 3D assets unless the user approved them.
6. Use PCG for scatter. Use Sequencer for a 30-second flythrough unless the brief names another length.
7. After every pass, save screenshots and `stat unit` numbers.
8. Put the time budget in the kickoff. The course Unreal kickoff uses 6 hours.

The brass-gallery study shows the headless path: plan the map in Python, discover the editor, then build through a commandlet and export GLB. Use that path when the user wants a reproducible map without driving the viewport by hand.

```bash
python3 -B adapters/unreal/bridge.py plan --full
python3 -B adapters/unreal/bridge.py discover
python3 -B adapters/unreal/bridge.py build --out "$(mktemp -d)/map" --run --glb
```

Web export in 5.9 is Experimental, needs a source build, and uses the mobile renderer. For a browser deliverable, ship Three.js. Unreal stays the open-world and character desk.

## C++ no-engine path

Pick this path when all three are true:

- The deliverable is a film or a cinematic, not something people play.
- Every mesh, texture, and sound should come from code, with no asset licences to clear.
- Minutes per frame are acceptable, because nothing has to run at 60 fps.

If people need to walk around, return to Three.js or Unreal. A project can do both: the walkable world in Three.js, the trailer from an offline path.

### Style library

Start from `github.com/petergpt/cpp-3d-styles` when the look is still open. The library has 630 reusable C++ styles. Each style is a six-second film, a short recipe, and the C++ that made it. The repo also ships a Code to Video (C++) skill and 15 longer films, all MIT. Read `AGENTS.md` and follow that skill. Do not load the whole catalogue into context.

```bash
git clone https://github.com/petergpt/cpp-3d-styles.git
cd cpp-3d-styles
python3 styles.py find "rain soaked neon reflections"
python3 styles.py code 503
python3 styles.py extract 503 ./study-503
```

- `find` returns up to three looks.
- `code` shows where the technique lives.
- `extract` writes an editable copy.

Test the hardest beat in motion first. Then render, review, and deliver the MP4 plus the editable C++. If the user already knows the look, paste the copied recipe instead of asking the style picker for three suggestions.

A finished film needs an independent picture and sound review by the lead model with a video tool. Flag any review that could not be finished. Do not mark the film delivered on an unfinished review.

### Custom path tracer

When the user wants a renderer written for this film:

1. Write plain C++17. Use no game engine and no imported models or textures.
2. Implement a path tracer with a BVH. The brief names samples per pixel.
3. Render three passes and stop after each to look at the frames: wireframe for layout and scale, clay for shapes and light, final for materials.
4. Sign off the clay pass before spending samples on materials.
5. Keep every timing in one `TIMELINE` struct and every look parameter in one place.
6. Seed all randomness so one `t` always gives one frame.
7. Render frames to `/renders`, encode with FFmpeg, then review picture and sound frame by frame as a separate critic. Fix and re-render only the shots that fail.
8. Report triangle count, seconds per frame, the three frames you are least sure about, and the build and render commands.

A published Metal offline path, useful as a reference budget when the user is on a Mac and asks for that look:

- Ray-trace each frame on its own at 4K, 48 samples per pixel per frame.
- Apply a 36-tap spatial filter guided by depth and normals to clean indirect light, rough reflections, and haze.
- Synthesize the sound layers in Python. The harbor example used 14 layers.
- Keep the wireframe, clay, final order in the breakdown.

The course film prompt denoises indirect light only. Extend the same depth-and-normal guide to rough reflections and haze only when the brief asks for those.

Independent review means a critic who did not write the shot lists the failures. The author of the renderer then re-renders the failed shots. Picture review and sound review are both required.
