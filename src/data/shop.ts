import type { ProductEngine, ProductFormat } from "@/types/product";

export const ENGINE_OPTIONS: { id: ProductEngine; label: string }[] = [
  { id: "Unity", label: "Unity" },
  { id: "Unreal", label: "Unreal Engine" },
  { id: "Godot", label: "Godot" },
  { id: "Blender", label: "Blender" },
];

export const FORMAT_OPTIONS: { id: ProductFormat; label: string }[] = [
  { id: "FBX", label: "FBX" },
  { id: "GLB", label: "GLB / glTF" },
  { id: "OBJ", label: "OBJ" },
  { id: "BLEND", label: "BLEND" },
  { id: "USDZ", label: "USDZ" },
];

export const PRICE_PRESETS = [
  { id: "any", label: "Any price", min: 0, max: Infinity },
  { id: "under-50", label: "Under $50", min: 0, max: 49 },
  { id: "50-100", label: "$50 – $100", min: 50, max: 100 },
  { id: "100-150", label: "$100 – $150", min: 100, max: 150 },
  { id: "over-150", label: "$150+", min: 150, max: Infinity },
] as const;

export const SORT_OPTIONS = [
  { id: "featured", label: "Featured" },
  { id: "newest", label: "Newest" },
  { id: "price-asc", label: "Price: Low to high" },
  { id: "price-desc", label: "Price: High to low" },
  { id: "name-asc", label: "Name: A–Z" },
] as const;
