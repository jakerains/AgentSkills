# Blender and community assets for immersive slides

Use this reference when a slide's meaning depends on an object, physical movement, lighting, depth, or a spatial reveal. Choose the representation after deciding what the audience must understand.

## Choose the representation

| Audience action | Useful representation | Delivery implications |
| --- | --- | --- |
| Watch a reveal, then advance | Rendered stills, a short video, or a sprite sequence | Easy to embed in HTML or an artifact. Overlay readable HTML text and controls. |
| Drag an object, rotate around it, inspect details | GLB with a web renderer | Requires WebGL, a bundled renderer and loader, and a fallback image. |
| Adjust one conceptual variable and see the result | DOM, SVG, Canvas, or procedural geometry | Often simpler and more responsive than importing a detailed model. |
| Move between several scenes with consistent camera and light | Shared 3D scene controlled by slide state | Keep the scene mounted, change state deliberately, and dispose resources at teardown. |

For an anchor metaphor, define which physical property expresses the idea. Weight can resist movement. A chain can connect commitments. Raising an anchor can release a constraint. The audience action should expose that relationship. Decorative rotation alone rarely explains it.

## Find an asset

1. Search for the needed object and silhouette before searching for a full scene. Select the smallest asset that serves the metaphor.
2. Prefer a simple model with separable parts and understandable topology. A heavy scene can take longer to adapt than building a few primitives.
3. Read the individual asset's license, author, source page, file format, size, and supported Blender version. Keep those fields in an asset manifest beside the project.
4. Preview the asset before integrating it. Check shape, texture quality, useful view angles, and whether moving parts are separate.
5. Retain source and exported files separately. Record modifications and include attribution in the delivered page when its license requires it.

Poly Haven publishes its assets under CC0 and permits commercial use and redistribution. Its live API has separate usage terms. Use its official asset tooling when available. [Poly Haven asset license](https://polyhaven.com/license), [Poly Haven API terms](https://github.com/Poly-Haven/Public-API/blob/master/ToS.md)

BlendSwap carries several license types. Verify the selected record. Its MCP reports uploader-declared licenses, and search/get metadata are free. Read the current account allowance before a download that could spend credits. Paid rendering or generation requires the quoted cost and the user's approval. [BlendSwap](https://blendswap.com/about), [BlendSwap API and MCP reference](https://blendswap.com/3d-mcp-api/docs)

Poly Pizza and Sketchfab are additional sources when the host exposes them. Check each selected asset's license and actual download availability. Keep the provider and author attribution even when the source is discovered through an aggregator.

## Use Blender when available

Discover available tools in the current host instead of assuming a namespace. Useful operations include `get_scene_info`, `get_object_info`, `get_viewport_screenshot`, and `execute_blender_code`. Community asset integrations may expose search, preview, and download operations for Poly Haven, Poly Pizza, and Sketchfab.

1. Inspect the active scene before editing. Use a dedicated project file or collection and save the editable source to the output directory.
2. Import the selected asset, normalize its scale and orientation, and choose a pivot that makes the intended action natural.
3. Simplify unnecessary geometry and textures. Preserve the silhouette and details visible at presentation size.
4. Establish a camera, background, and restrained lighting before adding effects. Check the object at the smallest supported tablet viewport.
5. Use descriptive object names for parts controlled by the page. Export only needed objects.
6. Choose either baked media or a GLB export. Bake procedural materials and unsupported scene effects when the web representation needs them.
7. Load the exported result in the actual delivery page. Verify materials, transparency, scale, animation, and interaction there.

For GLB, use the glTF exporter in the installed Blender version. Check its documented supported materials and animations. Keep the .blend file as the editable source. [Blender glTF documentation](https://docs.blender.org/manual/en/latest/addons/scene_gltf2.html)

### Headless Blender fallback

When the live addon is unavailable, locate an installed Blender executable. On macOS the application commonly exposes `/Applications/Blender.app/Contents/MacOS/Blender`. Run it in background mode on a separate authoring file. Use an authored scene and save editable changes separately. The bundled exporter takes a .blend, the name of a collection containing the subject, and a new output path. It packages the selected renderable objects as a GLB for a web renderer. Test the final materials and animation in the destination.

```sh
blender --background --disable-autoexec subject.blend --python-exit-code 1 --python /path/to/immersive-slides/scripts/export_collection.py -- "Subject" /absolute/path/subject.glb
```

For presenter-led camera moves, render the scene to images or a short loop and retain the same beat state in HTML. A cropped high-resolution still plus a crossfade between two meaningful viewpoints can be enough. Package author credits with either output.

## Deliver a portable result

For one offline HTML file, inline the code and package media into the HTML. Small images and GLB payloads can be embedded as data. Three.js GLTFLoader accepts a data URI or parses an ArrayBuffer. Bundle the renderer and loader too. A CDN import would add a network dependency. Compression formats can require separate decoder assets, which also need to be packaged. [Three.js GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html)

For larger assets, prefer a local site directory with `index.html`, scripts, and an `assets/` folder. Use relative paths and test through a local HTTP server. Offer a single-file edition with a lighter baked representation when the full 3D scene makes that file unwieldy.

For Claude artifacts or another hosted preview, inspect the host's supported libraries, media URLs, and file capabilities. Use the same story state and interactions with a compatible renderer. Confirm execution in that host before calling the artifact finished.

Provide a poster or still fallback, reduced-motion behavior, and a keyboard equivalent for drag actions. Keep essential text in HTML. Pause rendering when hidden and release graphics resources when the scene is removed.

## Suggested manifest fields

Use one record per external asset with `title`, `author`, `source_url`, `license_name`, `license_url`, `license_evidence`, `downloaded_at`, `original_file`, `exported_file`, `modifications`, and `attribution_text`. Keep package sizes and dependency versions with the project so later exports can be reproduced.
