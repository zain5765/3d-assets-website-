import type { ProductCategory } from "@/types/product";

export interface Category {
  id: ProductCategory;
  label: string;
  description: string;
}

export const categories: Category[] = [
  {
    id: "characters",
    label: "Characters",
    description: "Heroes, NPCs, and stylized figures ready for production.",
  },
  {
    id: "environments",
    label: "Environments",
    description: "Modular scenes and biomes built for real-time engines.",
  },
  {
    id: "props",
    label: "Props",
    description: "Set dressing, interactables, and world clutter packs.",
  },
  {
    id: "vehicles",
    label: "Vehicles",
    description: "Ground, air, and sci-fi craft with clean LODs.",
  },
  {
    id: "weapons",
    label: "Weapons",
    description: "Melee and ranged kits with PBR maps included.",
  },
];
