import type { ProductFormat } from "@/types/product";

export const FORMAT_GUIDES: Record<
  ProductFormat,
  { label: string; summary: string; usedFor: string }
> = {
  GLB: {
    label: "GLB (glTF binary)",
    summary:
      "A single compressed file with mesh, materials, and textures. Best for web viewers, real-time engines, and fast imports.",
    usedFor: "Unity, Unreal, Godot, Three.js, and glTF pipelines",
  },
  FBX: {
    label: "FBX",
    summary:
      "Industry-standard interchange with hierarchy and materials. Use this when your DCC or engine expects Autodesk FBX.",
    usedFor: "Maya, 3ds Max, Unity, Unreal, and most studio pipelines",
  },
  OBJ: {
    label: "OBJ + MTL",
    summary:
      "Widely supported mesh format with a companion material file. Simple, compatible, and easy to inspect or retopologize.",
    usedFor: "Blender, ZBrush, CAD tools, and legacy importers",
  },
  BLEND: {
    label: "Blender source (.blend)",
    summary:
      "Native Blender file with the authored scene, materials, and texture links. Edit, rig, or re-export from the source.",
    usedFor: "Blender 3.x / 4.x lookdev, rigging, and re-export",
  },
  USDZ: {
    label: "USDZ",
    summary:
      "Apple’s packed USD format for AR Quick Look and RealityKit. Not included in this listing.",
    usedFor: "iOS AR, Reality Composer, and USD pipelines",
  },
};
