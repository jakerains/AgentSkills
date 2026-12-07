---
name: immersive-slides
description: Turn notes, research, or a talk into a continuous, full-screen, click-through presentation with cinematic worlds, physical metaphors, and restrained interface. Use for immersive or cinematic slides, playable explainers, visual double meanings, presentations like The Last Boring Slide, or a talk requested as standalone HTML, a Claude Artifact, or a presentation site. Support presenter-led beats and self-guided exploration.
---

# Immersive slides

Make one continuous presentation someone could *perform*. Default to a full-bleed stage, continuous cinematic scenes, and click or Right Arrow to advance. Let the visual mechanism tell the story. Keep visible navigation and explanatory panels off the stage unless the brief calls for them. Find a moment when the audience sees an ordinary thing, something changes, and the same thing suddenly means something else.

## Read the brief as a story

Extract the audience, the decision or insight they should leave with, the facts that must survive, and the running time if given. Keep quotes, units, dates, denominators, and uncertainty attached to their sources. Label hypothetical models on screen where they first appear. When the brief is qualitative, use an illustrative mechanism without inventing measurements. Use speaker notes or a transcript for qualifications that would crowd the scene.

Honor the requested deliverable. For “design this” produce a storyboard with staging and actions. For “build this,” make the playable result. Choose one local, self-contained HTML file by default. If asked for an Artifact, page, or site, read [delivery](references/delivery.md) and target the surface actually available.

## Find the physical idea

Underline phrases the speaker actually uses. Words like “carving space,” “holding pattern,” or “no anchor bias” may contain an overlooked physical direction. Preserve the speaker’s turn of phrase when the scene gives it a second reading.

Before writing code, try three different ways to express the hardest claim. Write each as one sentence: **When [a visible thing changes], [a consequence follows], because [the rule in the content].** Compare them for fidelity, recognizability at a distance, and whether the audience can predict the wrong outcome first. Keep the working notes internal unless the user asks for concept options.

A double meaning earns its place when the everyday object obeys the same rule as the abstract idea. In the anchor example a boat initially looks safe. A change of viewpoint reveals the fixed chain. The rising sea makes that original protection a liability. Release changes the outcome. The source of the surprise is the unchanged length. Find your own object, variable, and invariant in the supplied material. Other useful forms include a familiar interface that becomes physical, an ordinary unit that expands, or two outcomes revealed in the same view. Read [scene craft](references/scene-craft.md) for worked examples and staging.

## Direct each scene

Sketch a compact beat sheet. For each beat record the claim, the first thing visible, the one variable that changes, what remains fixed, who initiates the change, and the frame where the presenter can pause. Choose a few high-value reveals. A plain chart, quiet sentence, or still close-up can carry the rest.

Map the story as a connected shot sequence. For every boundary, specify the outgoing held frame, the carried object or motion, the camera and light change, and the arrival frame. Read [continuous cinema](references/continuous-cinema.md) for the shot, staging, and playback contract. When a scene becomes a physical object in the next world, use the [linked-scenes starter](references/linked-scenes.md). For implementation research, the [reference library map](references/reference-library.md) points to the full archived code and observed frames. Stage the changes in a legible order. Establish the ordinary reading. Allow a prediction. Move the camera or the object to expose the hidden relationship. Use on-scene copy only when it adds an essential measure, action cue, or line of narration. Keep it rare and composited into the image. Hold on the consequence. End with a callback or a choice that answers the opening question. Let the next scene inherit a recognizable element when that makes the transition intelligible.

Separate presenter pacing from audience manipulation. An advance click may trigger an authored sequence with several timed motions. Give the viewer direct in-world manipulation when changing it answers a meaningful question. Keep its keyboard equivalent and route onward discoverable through help or visible only in that moment. Keep touch gestures distinct from advancing.

## Build the stage

For the realistic cinematic mode, start with a full-viewport Three.js or equivalent scene. Establish a coherent world, camera choreography, shadows, practical lighting, materials, atmosphere and visible cause and effect. Use DOM for accessible transport, notes and the transcript. Use flat illustration only where the story calls for it, for example as an opening image that becomes physical. Choose baked Blender frames when only the authored camera needs to move. For external models, local Blender, GLB, and credits, read [assets](references/assets.md).

Give the scene a clear silhouette, a physical scale reference, a deliberate viewpoint, and one focal event. Design the composition for the final held frame as well as the animation. Make text readable on the actual background. Avoid filling the stage with chrome. Keep transport, notes, direct scene access where helpful, and interaction instructions discoverable. For a scored deck, invoke the **music** skill for the instrumental score and **sound-effects** for physical cues and ambience. Follow [scoring a playable presentation](references/audio.md) to tie both to the beat state. Sound starts by user choice, and the reveal remains legible in silence.

Use one explicit scene/beat state. Derive stable visual endpoints from it. Keep transient motion separate from data and navigation. Cancel outgoing timers or frame callbacks so an old reveal cannot change the new scene. Define how Next during an animation, Previous, and replay behave. Reconstruct prior beats deterministically. Pause expensive rendering while hidden. Support reduced motion with settled frames that communicate both the changed variable and consequence.

## Prove the presentation

Play through the complete presentation through its ordinary entry point. Inspect the outgoing, midpoint and arrival frames of each chapter transition. Confirm the same world, story, or physical mechanism carries through the edits. Run a silent comprehension pass with notes closed. Ask a reviewer unfamiliar with the brief to say what changed, what caused it, and what carried into the next scene. Strengthen the staging if the answer depends on reading notes. Test the opening, the strongest reveal, the held payoff, Previous, replay, rapid navigation, and the ending. Exercise the subject control independently of transport. Inspect at desktop and tablet sizes. Check keyboard, reduced motion, source labels, and legibility during motion. For an offline file, open it with networking disabled. For a published link or native artifact, verify that exact surface before describing it as live.

Deliver the playable file or requested surface, the controls needed to experience the best moment, and any unverified host or asset dependencies. Keep editable project files when they matter to the requested workflow.
