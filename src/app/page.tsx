import { BestSellers } from "@/components/home/BestSellers";
import { CategoryStrip } from "@/components/home/CategoryStrip";
import { FeaturedAssets } from "@/components/home/FeaturedAssets";
import { Hero } from "@/components/home/Hero";
import { NewReleases } from "@/components/home/NewReleases";
import { StudioPromise } from "@/components/home/StudioPromise";
import { categories } from "@/data/categories";
import {
  getBestSellers,
  getFeaturedProducts,
  getNewReleases,
} from "@/data/products";

export default function HomePage() {
  const featured = getFeaturedProducts();
  const bestSellers = getBestSellers();
  const newReleases = getNewReleases();

  return (
    <>
      <Hero />
      <FeaturedAssets products={featured} />
      <CategoryStrip categories={categories} />
      <BestSellers products={bestSellers} />
      <NewReleases products={newReleases} />
      <StudioPromise />
    </>
  );
}
