# Direct a continuous presentation

Treat each chapter boundary as an edit in a film the viewer has permission to pause. Use the full screen as the stage. Give the viewer one obvious action, usually click or Right Arrow. Use a hidden help or notes layer for keyboard controls and the accompanying talk. A short opening hint can teach the gesture and disappear. An optional viewer-controlled prop can use a visible handle inside its scene.

## Map the complete arc before polishing individual shots

Give each location or viewpoint a job. Advance one continuous question through all chapters. The ending should return to a place, object, sound, or composition the audience already knows and change their interpretation of it.

| Beat | Audience question | Change on screen | What carries into the next beat |
| --- | --- | --- | --- |
| Establish | What is this place, and where is the water going? | Follow runoff to a concrete inlet. | Current direction and a distinct floating marker. |
| Expose | How does this chamber handle a brief rush? | Pass through the same aperture and see the level rise and recede. | The marker, concrete sill, and fixed outlet. |
| Test | What changes if the rush keeps coming? | Repeat the relationship. The same empty space gradually disappears. | The rising surface and the fixed-width throat. |
| Move through | Where does it actually go? | The camera follows the outlet flow outside. | One motion, repeated steel ribs and a continuous water sound. |
| Resolve | What would change the result? | The wider gate releases more water. A crane rise exposes the whole route. | The inlet from the opening now reads as one piece of a system. |

Follow a shared landmark, motion vector, shape or sound between shots. For a new set, use the [linked scene patterns](linked-scenes.md). Obscure the cut inside a space that belongs to both views, match shapes across a directional cut, or project the new view through a real opening. Use direct cuts where they improve clarity. Avoid an arbitrary effect for each boundary. Plan the last visible instant of an outgoing shot and the first visible instant of its successor together.

## Make the world feel photographed

- Work at a coherent physical scale. Set eye height, lens, foreground and depth around the viewer’s question. A camera moving through an obstacle should pass through an authored opening or an intentional edit.
- Establish practical lights with a source the audience can locate. Balance soft fill, contact shadows, reflections, weather and haze. Tie every streak, spray or vibration to an object or physical event.
- Use silhouettes at the final held composition. For a before-and-after physical comparison, lock the camera and scale reference across the principal change. Move again after the consequence can be seen. Choose materials with believable roughness and texture size. Place repeated objects in structurally plausible positions. Observe still references and match the properties that make them feel real.
- Treat Blender, community GLB assets, procedural modeling and bespoke shaders as means of making the shot. Prefer original meshes or compatible asset licenses. Use media where a scene is performed for the audience and live spatial rendering where they can manipulate it.
- Put essential measurements on the object if the scene needs them. Reserve explanatory wording for a deliberate title, short decisive lines, speaker notes, or a transcript. Preview the film without notes and check whether the principal action still reads.

## Implement rehearsable time

Define authored beat state, timing and holds separately from ambient motion. A beat endpoint should hold until the audience advances. Set camera endpoints, FOV, shot paths, physical object poses and audio triggers from the same state. Design a bounded early-click policy. Restore a supported previous position and replay cleanly. Preserve keyboard operation and reduced motion without introducing visible persistent UI. For a starter beat clock, use [cinematic playback](../assets/cinematic-playback.js) or the same callback contract in your stack.

With more than one live environment, preload near the current beat. Render old and new views separately only when the transition needs both. Use shared materials, instancing, capped pixel ratio, render scale and cheaper distant detail before giving up on the continuous shot. Confirm context-loss and fallback behavior when a host disallows WebGL.

## Review in motion

Watch the complete deck from its ordinary opening with the audience controls. Capture each chapter’s held frame, each handoff at its midpoint, and the top reveals. Verify which object or motion survives each transition. Flag cuts that expose a jump or demand explanation. Collect a second viewport, keyboard and pointer runs, a silent run and a replay. Track dropped or empty frames where they are visible. A set of valid screens or passing control tests gives insufficient evidence about the experience between them.
