export type ProductCategory =
  | "characters"
  | "environments"
  | "props"
  | "vehicles"
  | "weapons";

export type ProductFormat = "FBX" | "GLB" | "OBJ" | "BLEND" | "USDZ";

export type ProductEngine = "Unity" | "Unreal" | "Godot" | "Blender";

export type ProductSort =
  | "featured"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "name-asc";

export type ProductImageKind = "studio" | "detail" | "wireframe" | "materials";

export type ProductLicense =
  | "Royalty-Free"
  | "Commercial"
  | "Extended Studio";

export interface ProductImage {
  id: string;
  label: string;
  kind: ProductImageKind;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ProductCategory;
  price: number;
  polyCount: string;
  textureResolution: string;
  license: ProductLicense;
  rating: number;
  reviewCount: number;
  formats: ProductFormat[];
  engines: ProductEngine[];
  maps: string[];
  images: ProductImage[];
  featured: boolean;
  bestSeller: boolean;
  isNew: boolean;
  accent: string;
  viewerTint: string;
  modelPath: string;
}

export interface ShopFilters {
  query: string;
  categories: ProductCategory[];
  engines: ProductEngine[];
  formats: ProductFormat[];
  minPrice: number;
  maxPrice: number;
  sort: ProductSort;
}
