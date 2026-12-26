"""Puts the open Blender scene on the live page. Commit and push the live folder afterwards.

From a file:       blender -b live/scene.blend -P live/publish.py -- "What changed"
Inside Blender:    runpy.run_path("live/publish.py")["publish"]("What changed")
"""
import datetime
import hashlib
import json
import pathlib
import sys

import bpy

LIVE = pathlib.Path(__file__).resolve().parent


def publish(change):
    bpy.ops.wm.save_as_mainfile(filepath=str(LIVE / "scene.blend"), compress=True)
    (LIVE / "scene.blend1").unlink(missing_ok=True)

    # Everything goes into one JSON file, because the page's host redirects .glb files to another address.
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
    name = f"scene-{hashlib.sha256(export.read_bytes()).hexdigest()[:8]}.json"
    for old in LIVE.glob("scene-*.json"):
        old.unlink()
    export.rename(LIVE / name)

    now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    latest = {"file": name, "updated": now, "change": change}
    (LIVE / "scene.json").write_text(json.dumps(latest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Published {name}, {(LIVE / name).stat().st_size // 1024} KB")


if __name__ == "__main__":
    publish(sys.argv[sys.argv.index("--") + 1])
