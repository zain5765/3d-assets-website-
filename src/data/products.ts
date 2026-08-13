import type {
  Product,
  ProductImage,
  ProductLicense,
} from "@/types/product";

type ProductSeed = Omit<
  Product,
  | "textureResolution"
  | "license"
  | "rating"
  | "reviewCount"
  | "images"
  | "modelPath"
  | "packFiles"
> &
  Partial<
    Pick<
      Product,
      | "textureResolution"
      | "license"
      | "rating"
      | "reviewCount"
      | "images"
      | "modelPath"
      | "packFiles"
    >
  >;

function modelForCategory(category: Product["category"]) {
  switch (category) {
    case "characters":
      return "/models/fox.glb";
    case "weapons":
    case "vehicles":
      return "/models/helmet.glb";
    case "props":
      return "/models/duck.glb";
    case "environments":
    default:
      return "/models/helmet.glb";
  }
}

function buildImages(name: string): ProductImage[] {
  return [
    { id: `${name}-studio`, label: "Studio", kind: "studio" },
    { id: `${name}-detail`, label: "Detail", kind: "detail" },
    { id: `${name}-wire`, label: "Topology", kind: "wireframe" },
    { id: `${name}-maps`, label: "Materials", kind: "materials" },
  ];
}

function commerceFields(seed: ProductSeed): Pick<
  Product,
  | "textureResolution"
  | "license"
  | "rating"
  | "reviewCount"
  | "images"
  | "modelPath"
> {
  const idNum = Number(seed.id) || 1;
  const rating = Math.round((4.4 + ((idNum * 7) % 6) / 10) * 10) / 10;
  const reviewCount = 18 + idNum * 13;
  const textureResolution = seed.price >= 100 ? "4K" : seed.price >= 50 ? "2K–4K" : "2K";
  const license: ProductLicense =
    seed.price >= 120 ? "Extended Studio" : seed.price >= 60 ? "Commercial" : "Royalty-Free";

  return {
    textureResolution,
    license,
    rating,
    reviewCount,
    images: buildImages(seed.slug),
    modelPath: modelForCategory(seed.category),
  };
}

function createProduct(seed: ProductSeed): Product {
  const generated = commerceFields(seed);
  return {
    ...seed,
    textureResolution: seed.textureResolution ?? generated.textureResolution,
    license: seed.license ?? generated.license,
    rating: seed.rating ?? generated.rating,
    reviewCount: seed.reviewCount ?? generated.reviewCount,
    images: seed.images ?? generated.images,
    modelPath: seed.modelPath ?? generated.modelPath,
    packFiles: seed.packFiles ?? [],
  };
}

const seeds: ProductSeed[] = [
  {
    id: "1",
    slug: "ember-scout",
    name: "Ember Scout",
    tagline: "Agile recon character with modular gear.",
    description:
      "A production-ready scout built for third-person action. Clean topology, 4 LOD levels, and separable armor plates for outfit variation. Includes idle and locomotion-ready bone structure aligned to common humanoid rigs.",
    category: "characters",
    price: 79,
    polyCount: "42k tris",
    formats: ["FBX", "GLB", "BLEND"],
    engines: ["Unity", "Unreal", "Blender"],
    maps: ["Albedo", "Normal", "Roughness", "Metallic", "AO"],
    featured: true,
    bestSeller: true,
    isNew: false,
    accent: "#C8A27D",
    viewerTint: "#8B7355",
  },
  {
    id: "2",
    slug: "drift-harbor",
    name: "Drift Harbor",
    tagline: "Coastal modular environment kit.",
    description:
      "Weathered docks, crates, and shoreline pieces designed to snap together. Optimized for open-world streaming and baked lighting workflows, with collision meshes and trim-sheet friendly UVs.",
    category: "environments",
    price: 129,
    polyCount: "186k tris",
    formats: ["FBX", "GLB"],
    engines: ["Unity", "Unreal"],
    maps: ["Albedo", "Normal", "Roughness", "AO"],
    featured: true,
    bestSeller: true,
    isNew: false,
    accent: "#6B7F99",
    viewerTint: "#4A5A6E",
  },
  {
    id: "3",
    slug: "pulse-rifle-mk2",
    name: "Pulse Rifle MK2",
    tagline: "Sci-fi rifle with animated parts.",
    description:
      "First-person and third-person meshes, separable magazine and stock, and game-ready PBR maps authored at 4K. Socket helpers included for muzzle flash, optics, and ammo readout attachments.",
    category: "weapons",
    price: 49,
    polyCount: "18k tris",
    formats: ["FBX", "GLB", "OBJ"],
    engines: ["Unity", "Unreal", "Godot"],
    maps: ["Albedo", "Normal", "Roughness", "Metallic", "Emission"],
    featured: true,
    bestSeller: true,
    isNew: true,
    accent: "#7A9080",
    viewerTint: "#4F6358",
  },
  {
    id: "4",
    slug: "cargo-skiff",
    name: "Cargo Skiff",
    tagline: "Compact industrial hauler.",
    description:
      "A compact freight vehicle with interior cabin, cargo bay, and damaged variant materials for narrative scenes. Landing gear and door pivots are separated for animation pipelines.",
    category: "vehicles",
    price: 99,
    polyCount: "64k tris",
    formats: ["FBX", "GLB", "BLEND"],
    engines: ["Unity", "Unreal", "Blender"],
    maps: ["Albedo", "Normal", "Roughness", "Metallic", "AO"],
    featured: true,
    bestSeller: false,
    isNew: false,
    accent: "#A89070",
    viewerTint: "#6E5C45",
  },
  {
    id: "5",
    slug: "relay-crate-pack",
    name: "Relay Crate Pack",
    tagline: "Twenty modular storage props.",
    description:
      "A dense set of crates, barrels, and tech cases with consistent texel density and collision-ready simplified meshes. Perfect for filling hangars, outposts, and logistics yards.",
    category: "props",
    price: 34,
    polyCount: "28k tris",
    formats: ["FBX", "GLB", "OBJ"],
    engines: ["Unity", "Unreal", "Godot", "Blender"],
    maps: ["Albedo", "Normal", "Roughness", "AO"],
    featured: false,
    bestSeller: true,
    isNew: false,
    accent: "#7D758C",
    viewerTint: "#524C5C",
  },
  {
    id: "6",
    slug: "ashen-warden",
    name: "Ashen Warden",
    tagline: "Heavy armor sentinel character.",
    description:
      "A hulking guardian with layered armor, detachable cape, and facial blendshapes for cinematic close-ups. Armor plates are modular for faction recolors and damage states.",
    category: "characters",
    price: 119,
    polyCount: "68k tris",
    formats: ["FBX", "GLB", "BLEND"],
    engines: ["Unreal", "Blender"],
    maps: ["Albedo", "Normal", "Roughness", "Metallic", "AO"],
    featured: false,
    bestSeller: false,
    isNew: true,
    accent: "#9A6B5C",
    viewerTint: "#6A463C",
  },
  {
    id: "7",
    slug: "neon-alley",
    name: "Neon Alley",
    tagline: "Night-city street slice.",
    description:
      "A vertical alley kit with signage, cables, and wet-road materials. Built for deferred pipelines and emissive night scenes, with LODs tuned for dense urban streaming.",
    category: "environments",
    price: 149,
    polyCount: "210k tris",
    formats: ["FBX", "GLB"],
    engines: ["Unity", "Unreal"],
    maps: ["Albedo", "Normal", "Roughness", "Metallic", "Emission", "AO"],
    featured: false,
    bestSeller: false,
    isNew: true,
    accent: "#6A8499",
    viewerTint: "#3F5566",
  },
  {
    id: "8",
    slug: "orbit-drone",
    name: "Orbit Drone",
    tagline: "Hover scout with hard-surface detail.",
    description:
      "A compact drone with rotating thrusters, LOD chain, and separate damage states for combat feedback. Includes emission masks for sensor and thruster FX.",
    category: "vehicles",
    price: 59,
    polyCount: "31k tris",
    formats: ["FBX", "GLB", "OBJ"],
    engines: ["Unity", "Godot"],
    maps: ["Albedo", "Normal", "Roughness", "Metallic", "Emission"],
    featured: false,
    bestSeller: false,
    isNew: true,
    accent: "#7A8494",
    viewerTint: "#4A5360",
  },
  {
    id: "9",
    slug: "sunken-temple",
    name: "Sunken Temple",
    tagline: "Ruined underwater dungeon set.",
    description:
      "Column fragments, mossy stone arches, and silt-covered props with dual dry/wet material sets for exploration levels. Modular pieces snap on a consistent grid.",
    category: "environments",
    price: 159,
    polyCount: "245k tris",
    formats: ["FBX", "GLB", "BLEND"],
    engines: ["Unreal", "Blender"],
    maps: ["Albedo", "Normal", "Roughness", "AO", "Height"],
    featured: true,
    bestSeller: false,
    isNew: false,
    accent: "#4F7A8A",
    viewerTint: "#2F4F5A",
  },
  {
    id: "10",
    slug: "ironclad-blade",
    name: "Ironclad Blade",
    tagline: "Fantasy greatsword with sheath.",
    description:
      "Hero melee weapon with scabbard, dual material variants, and first/third-person scaled meshes for action combat. Edge wear and metal response authored for close-ups.",
    category: "weapons",
    price: 29,
    polyCount: "9k tris",
    formats: ["FBX", "GLB", "OBJ", "USDZ"],
    engines: ["Unity", "Unreal", "Godot"],
    maps: ["Albedo", "Normal", "Roughness", "Metallic"],
    featured: false,
    bestSeller: true,
    isNew: false,
    accent: "#8C7A62",
    viewerTint: "#5A4C3C",
  },
  {
    id: "11",
    slug: "market-stall-kit",
    name: "Market Stall Kit",
    tagline: "Modular bazaar props and awnings.",
    description:
      "Twelve stall variants with cloth awnings, crates, and hanging goods — ideal for town hubs and open-world markets. Trim sheets keep variation cheap on memory.",
    category: "props",
    price: 45,
    polyCount: "52k tris",
    formats: ["FBX", "GLB", "BLEND"],
    engines: ["Unity", "Godot", "Blender"],
    maps: ["Albedo", "Normal", "Roughness", "AO"],
    featured: false,
    bestSeller: false,
    isNew: true,
    accent: "#B08968",
    viewerTint: "#6E5340",
  },
  {
    id: "12",
    slug: "rift-runner",
    name: "Rift Runner",
    tagline: "Stylized courier character.",
    description:
      "Lightweight runner with backpack sockets, facial blendshapes, and hand-painted PBR designed for stylized action adventures. Clean silhouette reads well at gameplay camera distances.",
    category: "characters",
    price: 89,
    polyCount: "36k tris",
    formats: ["FBX", "GLB"],
    engines: ["Unity", "Godot"],
    maps: ["Albedo", "Normal", "Roughness", "AO"],
    featured: false,
    bestSeller: true,
    isNew: true,
    accent: "#7E6B8C",
    viewerTint: "#4E4258",
  },
  {
    id: "13",
    slug: "apex-interceptor",
    name: "Apex Interceptor",
    tagline: "Atmospheric fighter craft.",
    description:
      "Hard-surface interceptor with landing gear, cockpit interior, and damage-state textures for cinematic flight sequences. Control surfaces are separated for animation.",
    category: "vehicles",
    price: 139,
    polyCount: "88k tris",
    formats: ["FBX", "GLB", "BLEND", "USDZ"],
    engines: ["Unreal", "Blender"],
    maps: ["Albedo", "Normal", "Roughness", "Metallic", "Emission", "AO"],
    featured: true,
    bestSeller: false,
    isNew: true,
    accent: "#6E7F95",
    viewerTint: "#3F4C5C",
  },
  {
    id: "14",
    slug: "arc-pistol",
    name: "Arc Pistol",
    tagline: "Compact energy sidearm.",
    description:
      "Small-form sidearm with glowing core, magazine swap animation targets, and optimized LODs for FPS and TPS kits. Includes holster-friendly bounding volumes.",
    category: "weapons",
    price: 39,
    polyCount: "12k tris",
    formats: ["FBX", "GLB", "OBJ"],
    engines: ["Unity", "Unreal", "Godot"],
    maps: ["Albedo", "Normal", "Roughness", "Metallic", "Emission"],
    featured: false,
    bestSeller: false,
    isNew: false,
    accent: "#6A8F88",
    viewerTint: "#3F5C57",
  },
  {
    id: "15",
    slug: "pine-ridge-forest",
    name: "Pine Ridge Forest",
    tagline: "Conifer biome starter pack.",
    description:
      "Trees, rocks, ground clutter, and wind-ready foliage cards authored for large outdoor streaming worlds. Includes impostor-friendly LODs and ground blend masks.",
    category: "environments",
    price: 179,
    polyCount: "320k tris",
    formats: ["FBX", "GLB"],
    engines: ["Unity", "Unreal"],
    maps: ["Albedo", "Normal", "Roughness", "AO", "Subsurface"],
    featured: true,
    bestSeller: true,
    isNew: false,
    accent: "#5F7A5C",
    viewerTint: "#3A4C38",
  },
  {
    id: "16",
    slug: "lab-console-set",
    name: "Lab Console Set",
    tagline: "Sci-fi research furniture pack.",
    description:
      "Eight interactive consoles and desks with screen emission masks and clean hard-surface bevels for interior levels. Designed for readable silhouettes under dramatic lighting.",
    category: "props",
    price: 54,
    polyCount: "41k tris",
    formats: ["FBX", "GLB", "OBJ", "BLEND"],
    engines: ["Unity", "Unreal", "Blender"],
    maps: ["Albedo", "Normal", "Roughness", "Metallic", "Emission", "AO"],
    featured: false,
    bestSeller: false,
    isNew: true,
    accent: "#6B7C8F",
    viewerTint: "#404E5C",
  },
  {
    id: "17",
    slug: "emerald-whisker-mage",
    name: "Emerald Whisker Mage",
    tagline: "Textured mage character with private source files.",
    description:
      "A fully textured mage character authored for game and film pipelines. Rotate the public web preview on this page. The production source pack — full-resolution GLB, FBX, OBJ, and the native Blender file — stays private and unlocks only after purchase.",
    category: "characters",
    price: 37,
    polyCount: "Web preview · full-resolution source after purchase",
    textureResolution: "2K–4K",
    license: "Private",
    rating: 0,
    reviewCount: 0,
    formats: ["GLB", "FBX", "OBJ", "BLEND"],
    engines: ["Unity", "Unreal", "Godot", "Blender"],
    maps: ["Albedo", "Normal", "Roughness", "Metallic"],
    images: [
      {
        id: "emerald-whisker-mage-studio",
        label: "Studio",
        kind: "studio",
        src: "/images/products/emerald-whisker-mage/studio.png",
      },
      {
        id: "emerald-whisker-mage-detail",
        label: "Detail",
        kind: "detail",
        src: "/images/products/emerald-whisker-mage/detail.png",
      },
      {
        id: "emerald-whisker-mage-angle",
        label: "Angle",
        kind: "studio",
        src: "/images/products/emerald-whisker-mage/turntable.png",
      },
    ],
    featured: true,
    bestSeller: false,
    isNew: true,
    accent: "#5FAE8A",
    viewerTint: "#2F5C4A",
    modelPath: "/models/previews/emerald-whisker-mage.glb",
    previewPoster: "/images/products/emerald-whisker-mage/studio.png",
    packFiles: [
      {
        format: "GLB",
        fileName: "emerald-whisker-mage.glb",
        contentType: "model/gltf-binary",
      },
      {
        format: "FBX",
        fileName: "emerald-whisker-mage_fbx.zip",
        contentType: "application/zip",
      },
      {
        format: "OBJ",
        fileName: "emerald-whisker-mage_obj.zip",
        contentType: "application/zip",
      },
      {
        format: "BLEND",
        fileName: "emerald-whisker-mage.blend",
        contentType: "application/octet-stream",
      },
    ],
  },
];

export const products: Product[] = seeds.map(createProduct);

export const PRICE_BOUNDS = {
  min: 0,
  max: Math.max(...products.map((product) => product.price)),
};

export function getFeaturedProducts() {
  return products.filter((product) => product.featured);
}

export function getBestSellers() {
  return products.filter((product) => product.bestSeller);
}

export function getNewReleases() {
  return products.filter((product) => product.isNew);
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(category?: string) {
  if (!category) return products;
  return products.filter((product) => product.category === category);
}

export function getRelatedProducts(slug: string, limit = 4) {
  const current = getProductBySlug(slug);
  if (!current) return [];

  const sameCategory = products.filter(
    (product) =>
      product.slug !== slug && product.category === current.category,
  );

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  const fillers = products.filter(
    (product) =>
      product.slug !== slug &&
      !sameCategory.some((item) => item.id === product.id),
  );

  return [...sameCategory, ...fillers].slice(0, limit);
}
