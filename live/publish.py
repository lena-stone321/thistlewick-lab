"""Puts the open Blender scene on the live page. README.md lists the steps that follow.

From a file:       blender -b live/scene.blend -P live/publish.py -- "What changed"
Inside Blender:    runpy.run_path("live/publish.py")["publish"]("What changed")
"""
import datetime
import json
import pathlib
import sys

import bpy

LIVE = pathlib.Path(__file__).resolve().parent


def publish(change):
    bpy.ops.wm.save_as_mainfile(filepath=str(LIVE / "scene.blend"), compress=True)
    (LIVE / "scene.blend1").unlink(missing_ok=True)

    # One file with everything in it, so that a visitor never gets parts of two versions.
    bpy.context.preferences.addons["io_scene_gltf2"].preferences.allow_embedded_format = True
    export = LIVE / "export.gltf"
    bpy.ops.export_scene.gltf(
        filepath=str(export),
        export_format="GLTF_EMBEDDED",
        export_apply=True,
        export_cameras=True,
        export_lights=True,
        export_import_convert_lighting_mode="COMPAT",
        use_visible=True,
    )
    scene = json.loads(export.read_text(encoding="utf-8"))
    export.unlink()

    now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    scene["asset"]["extras"] = {"updated": now, "change": change}
    target = LIVE / "scene.json"
    target.write_text(json.dumps(scene, separators=(",", ":"), ensure_ascii=False), encoding="utf-8")
    print(f"Published: {change}, {target.stat().st_size // 1024} KB")


if __name__ == "__main__":
    publish(sys.argv[sys.argv.index("--") + 1])
