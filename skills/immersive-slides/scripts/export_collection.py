"""Run inside Blender on a .blend file. Arguments after -- are collection and new GLB path."""
import sys
from pathlib import Path

import bpy


def main():
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if len(args) != 2:
        raise ValueError("Expected a collection name and a new absolute .glb path")
    collection_name, output_name = args
    output = Path(output_name).expanduser()
    if not output.is_absolute() or output.suffix.lower() != ".glb":
        raise ValueError("Specify an absolute .glb output path")
    if output.exists():
        raise FileExistsError(output)
    collection = bpy.data.collections.get(collection_name)
    if collection is None:
        raise ValueError(f"Collection does not exist: {collection_name}")
    active_objects = bpy.context.view_layer.objects
    objects = [obj for obj in collection.all_objects if active_objects.get(obj.name)]
    if not objects:
        raise ValueError(f"No objects in the active view layer for {collection_name}")
    bpy.ops.object.select_all(action="DESELECT")
    for obj in objects:
        obj.select_set(True)
    active_objects.active = objects[0]
    output.parent.mkdir(parents=True, exist_ok=True)
    result = bpy.ops.export_scene.gltf(filepath=str(output), export_format="GLB", use_selection=True)
    if "FINISHED" not in result or not output.is_file():
        raise RuntimeError(f"GLB export failed: {result}")


if __name__ == "__main__":
    main()
