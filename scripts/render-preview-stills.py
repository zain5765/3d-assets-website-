"""Render studio stills from a GLB for the ATLAS product page."""

import math
import sys
from pathlib import Path

import bpy
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1 :]
input_path = argv[0]
output_dir = Path(argv[1])
output_dir.mkdir(parents=True, exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=input_path)

imported = [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]
if not imported:
    raise RuntimeError("No mesh found in GLB")

min_c = Vector((math.inf, math.inf, math.inf))
max_c = Vector((-math.inf, -math.inf, -math.inf))
for obj in imported:
    for corner in obj.bound_box:
        world = obj.matrix_world @ Vector(corner)
        min_c.x, min_c.y, min_c.z = min(min_c.x, world.x), min(min_c.y, world.y), min(min_c.z, world.z)
        max_c.x, max_c.y, max_c.z = max(max_c.x, world.x), max(max_c.y, world.y), max(max_c.z, world.z)

center = (min_c + max_c) / 2
size = (max_c - min_c).length
height = max(max_c.z - min_c.z, 0.2)

scene = bpy.context.scene
engine = "BLENDER_EEVEE_NEXT"
if engine not in bpy.types.RenderSettings.bl_rna.properties["engine"].enum_items.keys():
    engine = "BLENDER_EEVEE"
scene.render.engine = engine
scene.render.resolution_x = 1200
scene.render.resolution_y = 1200
scene.render.resolution_percentage = 100
scene.render.film_transparent = True
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
scene.render.filepath = str(output_dir / "studio.png")

world = bpy.data.worlds.new("Studio")
scene.world = world
world.use_nodes = True
bg = world.node_tree.nodes["Background"]
bg.inputs[0].default_value = (0.11, 0.11, 0.125, 1)
bg.inputs[1].default_value = 0.35

cam_data = bpy.data.cameras.new("PreviewCam")
cam_data.lens = 50
cam = bpy.data.objects.new("PreviewCam", cam_data)
scene.collection.objects.link(cam)
scene.camera = cam

def aim_sun(name, energy, color, offset):
    lamp = bpy.data.lights.new(name, "SUN")
    lamp.energy = energy
    lamp.color = color
    obj = bpy.data.objects.new(name, lamp)
    scene.collection.objects.link(obj)
    obj.location = center + offset
    direction = center - obj.location
    obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()


# World-fixed lights (same as the Three.js viewer) so every still stays
# the same colour instead of picking up a green/white cast from a new angle.
aim_sun("Key", 2.2, (1.0, 0.96, 0.92), Vector((size * 0.9, -size * 0.55, size * 1.15)))
aim_sun("Fill", 0.55, (0.54, 0.63, 0.74), Vector((-size * 0.7, size * 0.55, size * 0.35)))


def place_camera(distance_mul: float, yaw: float, pitch: float, target_z: float):
    dist = size * distance_mul
    x = center.x + dist * math.cos(pitch) * math.sin(yaw)
    y = center.y - dist * math.cos(pitch) * math.cos(yaw)
    z = center.z + dist * math.sin(pitch) + target_z
    cam.location = (x, y, z)
    direction = Vector((center.x, center.y, center.z + target_z)) - cam.location
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()


# Keep every still on the same side as the live 3D view (cauldron on the right).
shots = [
    ("studio.png", 1.55, math.radians(32), math.radians(16), height * 0.08),
    ("detail.png", 0.95, math.radians(28), math.radians(10), height * 0.22),
    ("turntable.png", 1.6, math.radians(58), math.radians(14), height * 0.05),
]

for filename, distance, yaw, pitch, target_z in shots:
    place_camera(distance, yaw, pitch, target_z)
    scene.render.filepath = str(output_dir / filename)
    bpy.ops.render.render(write_still=True)
