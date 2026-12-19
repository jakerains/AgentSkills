# Prompt templates

Paste a template into the lead agent. Replace bracketed slots. Keep the rest of the wording unless the user has already chosen different constraints. Ask before any template that can spend paid credits.

## Table of Contents

- [Harness kickoff](#harness-kickoff)
- [Location-scout briefs](#location-scout-briefs)
- [Multi-agent lead kickoff](#multi-agent-lead-kickoff)
- [Persistent mode steering](#persistent-mode-steering)
- [Blender prompts](#blender-prompts)
- [Higgsfield asset agent](#higgsfield-asset-agent)
- [Unreal 5.9 kickoff](#unreal-59-kickoff)
- [C++ prompts](#c-prompts)
- [Course prompts](#course-prompts)
- [First evening](#first-evening)

## Harness kickoff

Use this before any scene geometry. The lead must return six stills and the export command.

```text
Before building any scene, set up the render harness in this folder.

1. A dev server with a local link I can open.
2. A headless snapshot command (Playwright, Chromium with WebGPU) that
   captures 6 stills at fixed times t = 0, 5, 12, 20, 30, 40s and saves
   them to /proof/<pass-number>/.
3. Every moving thing reads from one deterministic time value t.
   Same t must give the same frame.
4. An offline 4K export: step t frame by frame, accumulate several
   samples per frame for motion blur, mux audio with FFmpeg.
5. Keep the last good pass. If a pass looks worse, roll back.

Run it once on a test cube, show me the 6 stills and the export command.
```

## Location-scout briefs

Write the place in domain vocabulary. Leave shader names, node names, and polygon budgets out.

### Forest cathedral example

```text
Build a 60-second 4K cinematic walkthrough of a colossal European Gothic
cathedral abandoned for over a century deep inside an old-growth temperate
forest, as a complete, believable 3D world filmable from any camera angle.
Research medieval Gothic structural mechanics, stone carving craft,
stained-glass leading, temperate forest plant succession, and architectural
weathering patterns first. Reconstruct 40-meter ribbed vaults, carved Gothic
piers, partially collapsed roof bays, and a massive ancient oak bursting out
of the central nave floor as nature reclaims the building.

Leave dense physical evidence of time: shattered stained glass, thick roots
splitting floor tiles and wrapping stone shafts, erosion, moss and lichen on
limestone, collapsed pews, rusted iron, and puddles mirroring the vaults
above. Focus on volumetric light shafts, colored light through glass onto
damp stone, drifting pollen, wind in the vines, and physical reflection,
refraction, and subsurface scattering.

Everything must exist in true 3D space with no single-camera forced
perspective or flat 2D cutouts. Use sub-agents to research, build, render,
and harshly critique each pass across architecture, botany, weathering
patina, lighting, and cinematography until every CG giveaway is gone.
```

### Four-block example

This is the Japan-lane brief, translated from the course. The last block is the org chart: named layers, screenshots, and a quality bar.

```text
Using Three.js, build the most photorealistic, striking 3D scene possible
that runs in real time in the browser, with HDR global illumination
(indirect and bounce light). Full code.

[SETTING] A narrow residential lane in Japan just after rain. Old two-storey
houses with tile roofs, mortar and board walls, block fences, house-number
plates, potted plants, AC units, gutters, U-shaped drains. Concrete poles
and tangled overhead wires. A car with headlights on at the far curve.
Cracked asphalt, rain streaks on walls, moss on fences. Stress the contrast
between mirror-like puddles and matte drying surfaces.

[LIGHT] Magic hour after rain, golden to blue. Sunlit cumulus in orange,
pink and violet. Cool sky light vs warm streetlamps and windows, all
stretched across the wet road.

[CAMERA] First-person walk like a body camera: eye height, subtle head bob,
wide-angle perspective, auto exposure, slight lens distortion, film grain.

[WORKFLOW]
- Fetch the reference images you need and use visual understanding tools.
- Don't stop at code. Launch the scene, walk it, screenshot several angles,
  and fix scale errors, blown or crushed lighting, floating objects and
  anything that looks CG. Iterate until it matches the references.
- Use as many sub-agents as you like: renderer + HDR/GI + sky shaders;
  houses, road and drains; poles, wires, lamps, props, car; original
  textures and roughness maps for wet asphalt and weathered walls.
```

### Four-block template

```text
Using [stack], build [the shot or the walkable scene] in true meter-scale 3D.

[SETTING] [Place, objects, materials, and the physical evidence of time.
Use the vocabulary of an architect, a cinematographer, or a naturalist.]

[LIGHT] [Time of day, color temperature, practical sources, and what the
light must reveal on a second surface.]

[CAMERA] [Where a person stands, eye height, lens character, and how the
body or the camera moves.]

[WORKFLOW]
- Fetch references and study scale, materials, and light before modeling.
- Launch the scene, capture the proof stills, and fix what looks CG.
- Split file-isolated owners. Agree dimensions, material slots, and pivot
  names before parallel work.
- Deliver [stills, playable link, or film] in [N] hours.

You have [N] hours. Share blockout stills as soon as the scene runs.
```

## Multi-agent lead kickoff

The lead spends the first 10 minutes splitting work. Each subagent owns its files and returns a still.

```text
You are the lead. Don't build anything yourself in the first 10 minutes.
Split [scene] into subagents, one per layer: renderer + light, architecture,
props, textures, camera. Add one QA agent that only walks the scene and
writes issues to /proof/qa.md, never fixes. Each subagent owns its own
files and must hand back a still from /proof/, not just code. Merge every
30 minutes, render the same five angles, and route fixes to the owner.
```

When the companion workshop layout is in use, map those layers onto the six file owners: Lead, Model, Finish, Light, Motion, and Review. The QA agent still writes issues and does not fix them.

## Persistent mode steering

### Clock

Put the time budget in the last line of the brief. Example close:

```text
Critique every pass harshly for anything that gives away CG, and keep
improving until it looks filmed on a modern cinema camera. Deliver the
final 4K video in 3 hours, and push visual quality as high as you possibly
can inside that window.
```

Longer clocks buy visible detail. The course reports six critique rounds in 3 hours and nearly twenty in 5 hours. Treat those counts as observations, not as a quota.

### Director notes

Check in at 15–20 minutes for blockout framing, and again before the final 4K export. Send plain notes. Real steers from the course:

```text
Keep the camera and exposure fixed. Change the sunlit floor from blue to
red and recompute the bounced light. Show me the shaded wall with the floor
out of frame.
```

```text
Can we make it feel more visceral, like I'm actually wearing a body cam?
Give the lens a slight curve at the edges, with slightly colder, more
exaggerated colors.
```

```text
Run one more pass. The stone columns still aren't good enough and the
material feels fake. Do a dedicated refinement pass targeting every stone
pier in the cathedral.
```

Be ambitious in the brief, and ask for frequent updates. A long run can travel far in a direction the user does not want.

### Second-model critic

Attach a screen recording of the build. The course default critic is Gemini 4 Neon. Use the model the user has available if that one is not.

```text
You are a harsh playtester and cinematographer. Watch this 60-second
capture. List the 10 things that most break the illusion, in order of how
much they hurt. For each: timestamp, what you see, what a real camera or
real place would show instead. No code, no shader names.
```

Paste the list back into the running lead thread as a steer. The critic does not edit the scene.

## Blender prompts

### Layered scene

```text
Use the Blender MCP. Build [scene] as Python scripts in /blender/,
one script per layer: terrain, architecture, props, people, lights, camera.
Every script must be re-runnable from an empty file.

After each layer, render three views at 960px in Eevee: wide, eye-level,
close-up. Save them to /proof/. Show me clay (no materials) before you
texture anything, then wireframe + clay + final for the same frame.

Scale is real meters. Nothing floats, nothing intersects. When the look is
locked, export hero assets as GLB for Three.js and render the film pass in
Cycles. You have 4 hours in Persistent mode. Send me the clay stills first.
```

### Seamless loop

```text
Use $blender-cinematic-loops to make a six-second vertical loop at 24 fps.
A chrome beetle unfolds its wings on a spinning vinyl record. Follow the
needle at groove level, rise with the beetle and return to the opening
reflection. Show me a low-resolution motion test before the final render.
Deliver the editable Blender scene, clean MP4 and a wireframe reveal.
```

The loop recipe renders one extra frame, compares the first and last, and exports the loop without the duplicate end frame. Check the duration with `ffprobe` against the six-second request.

## Higgsfield asset agent

```text
Use the Higgsfield MCP as the asset agent. For each prop in /refs/props/:
generate a clean product-style reference image first, then generate_3d from
it. Reject any mesh with melted details, open holes or baked-in lighting
and retry once with a cleaner reference. Download the GLB, place it in
Blender at real scale, render clay + final at 960px and add both stills to
/proof/assets/. Stop and ask me before spending more than [N] credits.
```

Replace `[N]` with the cap the user approved. If no cap exists, stop and ask before the first generation.

## Unreal 5.9 kickoff

```text
You're connected to my Unreal 5.9 editor through unreal-mcp, Blender
through blender MCP and fal. Build [place, time, one event] as a playable
level.

Blockout first with simple meshes, then take viewport screenshots from
the player start, a high wide and a close-up. Wait for my notes.
Hero props: generate reference with fal, mesh with Tripo, clean in Blender,
import as Nanite. Characters: MetaHuman with GASP locomotion.
Use PCG for scatter, Sequencer for a 30-second flythrough.
After every pass: screenshots + stat unit numbers. You have 6 hours.
```

Remove fal and Tripo from the prompt when the user has not approved those paid steps. The blockout and the three screenshots still run.

## C++ prompts

### Style-library starter

```text
Open https://github.com/petergpt/cpp-3d-styles
Read AGENTS.md and follow the Code to Video (C++) skill.

Make a 12-second film. The last ferry has just left. We see its
lights receding in a puddle on the pier. A bicycle wheel rolls
up and stops. Hold for a beat. The lights come back.

Suggest up to three styles and recommend one. Once I choose,
adapt its C++ to this story. Test the reflection in motion,
render and review the film, then give me the MP4 and editable C++.
```

If the user already chose a look, paste that style's copied recipe in place of "Suggest up to three styles and recommend one."

### Custom C++17 film

```text
Build a [SECONDS]-second film of [SCENE] in plain C++17 with no game
engine and no imported models or textures. Everything is code.

- Write the renderer yourself: a path tracer with a BVH, [SPP] samples
  per pixel, a depth+normal-guided denoise on indirect light only.
- Render in three passes and stop after each to look at the frames:
  wireframe (layout and scale), clay (shapes and light), final.
- Keep every timing in one TIMELINE struct, every look parameter in
  one place, and seed all randomness so one t always gives one frame.
- Render [W]x[H] frames to /renders, encode with FFmpeg, then review
  picture and sound frame by frame as a separate critic. Fix and re-render
  only the shots that fail.
- Report: triangle count, seconds per frame, the 3 frames you're least
  sure about, and the build + render commands.
```

## Course prompts

The first six are from the builders in the course. The rest are the course author's templates built from what worked.

### 1. Open-world racing

```text
Build a photorealistic AAA open-world racing game inspired by Forza
Horizon, using Blender, Three.js and WebGPU. Create a densely detailed
Japanese metropolis with realistic architecture, animated crowds, dynamic
traffic, Japanese storefronts, and fully modeled, drivable sports cars.
Implement realistic vehicle physics, drifting, suspension, collisions,
engine audio, racing AI, dynamic weather, wet asphalt, physically accurate
reflections, volumetric clouds, cinematic lighting, and rain particles.
Include a smooth third-person chase camera, minimap, speedometer, racing
objectives, and free-roam exploration. Prioritize breathtaking visual
fidelity, immersive environmental detail, responsive controls, and smooth
60+ FPS performance. Build everything from scratch without external assets,
and continuously test and refine until it looks and feels like a genuine
AAA racing game.
```

### 2. Polish pass

```text
Perform an extensive AAA-quality polishing pass. Replace every placeholder
with highly detailed, custom-built Blender models, including vehicles,
animated characters, buildings, and environmental props.

Transform the world into a breathtaking dystopian cyberpunk metropolis where
advanced technology merges seamlessly with lush nature. Introduce massive
robotic dragons flying above the city, autonomous robots, wildlife,
waterfalls, rivers, dense vegetation, and spectacular natural landscapes.

Leverage the most sophisticated capabilities of Blender, Three.js, WebGPU,
procedural generation, PBR materials, volumetric effects, advanced lighting,
reflections, physics, and animation.

Build everything from scratch without external assets. Take as much time as
necessary, even several hours, continuously testing, iterating, and refining
every detail. Prioritize photorealism, environmental density, immersion,
cinematic visual fidelity, and smooth performance. Do not settle for
shortcuts or unfinished placeholders.
```

### 3. Custom engine and C++ path tracer

```text
Build a photorealistic, playable first-person browser experience from
scratch in an empty repository. Work entirely clean-room, without inspecting
other projects.

## Art Direction
Create a hauntingly beautiful, abandoned railway terminal reclaimed by
nature years after humanity disappeared. Capture the loneliness of I Am
Legend. Golden morning sunlight through broken glass, overgrown vegetation,
rusted trains, wet surfaces, suspended dust and subtle traces of former
human life. Prioritize photographic realism, environmental storytelling and
cinematic composition from every walkable angle.

## Technical Architecture
- Three.js r185 and WebGL 2 as the foundation for a custom rendering engine.
- Seeded procedural geometry, spatial batching, collision and worker-based
  debris distribution.
- Original image-generated photorealistic textures, custom GLSL materials,
  micro-normals, roughness, weathering and wetness.
- Implement a custom offline C++ path tracer with BVH acceleration, 768
  samples per texel and 5 diffuse bounces. Generate irradiance lightmaps and
  directional volumetric probes from the same scene definition used by the
  renderer.
- Combine baked GI with real-time sunlight, filtered soft shadows, SSAO,
  ray-marched volumetric lighting and planar reflections.
- Temporal accumulation, adaptive exposure, bloom, cinematic color grading
  and optional WebGPU HDR output.
- Physically grounded first-person movement with subtle bodycam inertia,
  head motion and lens distortion.

## Production
Generate an original visual target first. Build the environment in modular
layers, capture actual gameplay at eye height, compare against the target
and iterate aggressively. Target native 4K rendering and 60 FPS at 1080p on
Apple Silicon. Measure real performance. Deliver a clean, documented
repository with reproducible lighting and asset pipelines, offline tests and
a 20-second cinematic 4K gameplay trailer. No pre-rendered backgrounds, fake
gameplay or flashlight-dependent lighting. Let the world itself be the
spectacle.
```

Keep Three.js r185 and WebGL 2 when this prompt is the brief. The studio map otherwise targets Three.js r187 with WebGPU and TSL. Do not silently rewrite the version the user pasted.

Image-generated textures in this prompt are a paid step. Ask before generating them.

### 4. Walkable pool

```text
Build me the most photorealistic first-person experience you can get
running in a browser. I want to see how far we can push a custom global
illumination system with HDR in a custom made engine that run in the
browser.

I'm imagining an abandoned municipal swimming pool. It's been empty for
years. Broken tiles, graffiti, a little water left in the deep end, traces
of people who've been living there. It's filthy. But outside it's a
beautiful sunny day, late in the afternoon. Low sunlight comes through the
broken windows and holes in the roof. I want to see it hit the wet tiles
and light up a wall the sun never touches.

I want to feel like I'm walking through this place with a body camera. Let
me walk right up to things, look down at my feet and turn around. The view
back into the room should be just as convincing as the opening shot.

Study real photos for scale, materials and light. Build the scene in code.
Work out what you can bake ahead of time and what needs to react as I move.

Start with one room. Give me a local link as soon as I can walk around.
```

### 5. Replay-locked lighting test

```text
Build a playable Three.js scene where a zombie grabs my shoulder. Run the
simulation at 120 Hz. Save the initial state and seed. Log inputs, camera
pose and FOV per tick.

Replay from the same state in daylight and on a rainy night. Give rain its
own random stream. Find the first tick his hand touches my shoulder in
daylight. Pause both takes there and show them side by side.
```

### 6. Game and trailer in one go

```text
Run the game and export the completed replay yourself. Capture exactly
2,400 frames at a fixed 60 fps for 40 seconds at 1920 × 1080. Include
original synchronized sound design. Keep the video free of menus, cursors
and browser chrome. Encode a high-quality H.264 MP4 with yuv420p, AAC audio
and fast start using FFmpeg. Check the duration, frame count and audio with
ffprobe. Watch the rail catch, shortcut and finish at full speed. Fix any
clipping, missed cues or unreadable action and render again if needed.
Report the verified MP4 path and how to play.
```

### 7. Brief writer

Run this on the critic model before opening the lead. The course default is Gemini 4 Neon.

```text
I'm about to brief a 3D coding agent on a multi-hour scene. Brainstorm five
visually striking real places that play to procedural 3D: dense physical
texture, one strong light source, something that moves. When I pick one,
write a 150-word brief in the vocabulary of an architect, a cinematographer
and a naturalist who have stood there: materials, wear, light direction and
color temperature, where the camera person stands, what happens in front of
them. No shader names, no code, no polygon counts.
```

### 8. Time-boxed scene template

```text
Build a 45-second native 4K continuous-shot 3D scene in Three.js + WebGPU +
TSL, pure procedural code, no imported models. [2–3 sentences: exact place,
time of day, where the camera person stands, the physical event and its
aftermath, in real domain vocabulary.] Everything lives in true meter-scale
3D driven by deterministic time t, with stereo sound synthesized from the
scene's motion. Research references, model, light, render multi-timestamp
stills, harshly critique anything that looks CG, fix it, repeat. You have 3
hours in Persistent mode. Share blockout stills as soon as the scene runs.
```

### 9. CG-tell hunt

```text
Pause new features. Render the 6 proof stills at 4K and list every CG
giveaway you can find: floating objects, repeating textures, perfect edges,
uniform roughness, light with no second bounce, scale errors. Rank them by
how much they break the illusion, fix the top five, re-render the same
frames and show me before and after side by side.
```

### 10. Camera over shaders

```text
Keep every asset and light. Move the camera to where a real person would
stand: eye height 1.6 m, something dark and close in the foreground, the
subject in the middle distance. Pull back half a step and trace where light
lands on a second surface. Give me three framings as stills before you
change any material.
```

### 11. Anime town with a skill

```text
Use $anime-game-builder in my existing Unity project.
Make a five-minute mystery set at a hillside laundromat after a summer
storm. A school uniform in the dryer is still getting wetter.
Let me walk from a bus stop to the shop, investigate the dryer and
change something I can spot on the walk back.
Show me the first playable shot before expanding the neighborhood.
```

### 12. Ship it

Use this as the last turn of any browser build.

```text
Package the build as one offline HTML file under 15 MB plus a static-site
folder. Add a 20-second trailer rendered from a recorded run, a README with
controls, GPU requirements and how to rebuild, and a tests folder that
checks deterministic replay. Measure fps at 1080p on this machine and write
the number in the README. Don't claim anything you didn't measure.
```

## First evening

One Persistent scene in about two hours:

1. Install Node, FFmpeg, uv, Playwright Chromium, and turn on Persistent mode.
2. Run the harness kickoff on a test cube. Confirm six stills and an MP4 export.
3. Ask the critic model for five places with prompt 7. Pick one.
4. Paste the time-boxed template, prompt 8, with "2 hours" in place of 3 hours. Start Persistent mode.
5. At minute 20, open the local link and send one director note about framing.
6. Return later, run prompt 9 once, then let the run finish.
7. On a later session, move the hero props to Blender or move the whole scene into Unreal.

The course times the install at about 20 minutes, the harness at 15, the brief at 10, and the kickoff at 5. Those are planning notes. The proof is the stills, not the clock.
