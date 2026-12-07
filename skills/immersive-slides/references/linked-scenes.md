# Connect different worlds

A cross-world transition has a departure image, a piece of that image the audience can follow and a destination pose. Design all three before implementing the effect.

## Choose how the images connect

| Where the motion goes | Implementation |
| --- | --- |
| Through a door, tunnel or window within one set | Keep one world mounted. Define the camera path through a real opening. Carry physical pose and lighting in one beat state. |
| Through a display or opening into another set | Render the outgoing view into a texture. Put that texture on a correctly sized plane in the destination scene, or map it onto that opening’s projected corners in a compositor. Start at a perspective match. Reveal the destination as the camera crosses the opening. |
| Into a new material | Bind the outgoing render to deformable geometry. Derive the end pose from the destination prop's projected position, scale and rotation. At the matched pose, hand it to the destination renderer. |
| Back through earlier scenes | Capture important frames at their last meaningful held state. Reuse the snapshots as objects in the final set. Let the new viewpoint reveal a relationship the earlier compositions could only imply. |

For a portal with perspective, let the receiving scene expose the actual world-space surface or its projected four corners. A compositor receives the rendered outgoing and incoming images and the shared transition progress. Use a perspective-correct quad or a plane inside the receiving scene. Depth, aspect ratio and color exposure need to agree at the handoff. For a fold, the geometry carries the outgoing scene image with it. Align the final fold with a real destination silhouette.

Keep per-beat clocks and transition clocks explicit. If both images are visible, advance each with the same sampled elapsed time. Canonical end frames should match the first clean frames after the transition. Flash frames, visible clips through unintended obstacles and a sudden direction reversal are things to inspect at speed. Queue or absorb an early click during a transition. Define where a back cue returns.

## The Last Boring Slide

The original makes its first chart into a physical surface. The previous image is still visible as a paper shader folds it into the next chapter's boat. Later the screen inside a graphic sequence becomes one screen in a dark reflective world. With a change in scale, the camera reveals an army of similar screens. At the end, the deck uses its own earlier pictures as objects in a spatial recap. These effects combine compositing and story structure. [Playable reference](https://thelastboringslide.com/)

Build a simplified bridge with gray geometry and a moving camera before adding textures, sound and expensive particles. Save departure, halfway, and arrival images. Then run the full sequence without stopping and check that the connection still reads at pace.

## Use the scene-frame starter

Open the [offline image-to-sheet study](../assets/frame-study.html) and click or press Right Arrow to fold the picture. Click again to unfold. It is a small test of a matched handoff.

[scene-frame.js](../assets/scene-frame.js) captures an opaque outgoing Three.js scene as a linear, high-dynamic-range render texture. It can be kept as a snapshot or refreshed before each frame during a live transition. A subdivided receiving mesh lets the captured picture bend. Use the same display aspect ratio for the departing and arriving view, and keep both cameras current when the viewport changes.

```js
const frame = createSceneFrame(renderer, width, height);
frame.capture(outgoingScene, outgoingCamera);
const paper = createFrameSurface(frame, 32, 20);
incomingScene.add(incomingCamera);
matchFrameToView(paper, incomingCamera, 2);
incomingScene.attach(paper);
renderer.render(incomingScene, incomingCamera);
```

Now move the receiving camera or animate the paper toward its destination object. If the paper changes shape, deform its vertex positions from an immutable copy of the original geometry and preserve the UVs. For a later recap, create another mesh using the same frame texture. Dispose each mesh's geometry and material when it leaves use. Dispose the frame only after its last consumer, including any recap, has finished. The helper covers a surface carrying an image. More elaborate reveal masks, material changes and destination shapes are authored for each story.
