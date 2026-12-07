# The reference library

Use this map when investigating a particular effect or comparing a new scene to the reference. The original-study archive lives beside the skill in the authoring checkout. In an uploaded skill, the bundled craft guides and JavaScript starters work on their own. Attach the separate source archive when a host needs the full implementation for inspection.

| Question | Where to look in the authoring checkout |
| --- | --- |
| What did the viewer actually see? | `original-runtime.md`, `original-review/contact-all.jpg` and the chapter's `middle`, `held` and `outgoing` captures. |
| How does the chart fold into the boat? | `original-study/transitions.md` entry for `fold`, followed by the boat's projected destination pose in `original-study/readable/scenes/boat.js`. |
| How do the linked views share a clock, camera targets, and old frames? | `original-study/architecture.md`, `original-study/readable/presentation.js` and the retrospective scene `readable/scenes/pile.js`. |
| How are the 13 worlds organized? | `original-study/scene-index.json` and `original-study/readable/scenes/`. The individual JS files here are excerpts from the formatted bundle and depend on its surrounding code. |
| Which deployment choices are optional? | `original-study/skillsafe-release/README.md`, `phone.js`, `poster.js`, and `engine-changes.diff`. The manifest enumerates all 23 deployed file paths. |
| What independent examples can I play or study? | `examples/headroom/headroom.html` and `immersion-transfer/index.html`. Their adjacent source files and verification records document the authoring and playback paths. |

When the local library is unavailable, use the [public reference presentation](https://thelastboringslide.com/) for observation and the [original Claude artifact](https://claude.ai/artifact/Cy2d8Vn63CnzCtonA1LSah) for provenance. Build original scenes and assets for the new brief. Preserve third-party notices and check the applicable license before redistributing a library or asset.
