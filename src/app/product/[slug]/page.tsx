import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ShieldCheck,
  Download,
  Infinity as InfinityIcon,
} from "lucide-react";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { ProductRating } from "@/components/product/ProductRating";
import { ProductSpecs } from "@/components/product/ProductSpecs";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import {
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/data/products";
import { formatPrice } from "@/lib/format";
import { getSiteUrl } from "@/lib/site";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Model not found" };

  const title = `${product.name} — Game-Ready 3D Model`;
  const description = `${product.tagline} ${product.polyCount}, ${product.textureResolution} textures, ${product.formats.join("/")} for ${product.engines.join(", ")}.`;
  const images = product.previewPoster
    ? [{ url: product.previewPoster, alt: product.name }]
    : undefined;

  return {
    title: product.name,
    description,
    alternates: {
      canonical: `/product/${product.slug}`,
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: `/product/${product.slug}`,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: product.previewPoster ? [product.previewPoster] : undefined,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const related = getRelatedProducts(product.slug, 4);
  const productUrl = `${getSiteUrl()}/product/${product.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: product.category,
    sku: product.id,
    url: productUrl,
    brand: {
      "@type": "Brand",
      name: "ATLAS",
    },
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "USD",
      price: product.price,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <div className="bg-canvas">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-6 md:px-8 md:pb-20 md:pt-32">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-fog"
        >
          <ArrowLeft size={15} aria-hidden />
          Back to shop
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 xl:gap-16">
          <ProductGallery product={product} />

          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
                {product.category}
              </p>
              {product.isNew ? (
                <span className="border border-line px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-fog-soft">
                  New
                </span>
              ) : null}
              {product.bestSeller ? (
                <span className="border border-bronze/40 px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-bronze-soft">
                  Best seller
                </span>
              ) : null}
            </div>

            <h1 className="mt-4 font-display text-4xl font-medium text-fog sm:text-5xl">
              {product.name}
            </h1>

            <p className="mt-3 text-lg font-light text-fog-soft">
              {product.tagline}
            </p>

            {product.reviewCount > 0 ? (
              <ProductRating
                rating={product.rating}
                reviewCount={product.reviewCount}
                className="mt-5"
              />
            ) : null}

            <div className="mt-8 flex flex-wrap items-end gap-3 border-y border-line py-6">
              <p className="font-display text-4xl font-medium tabular-nums text-fog">
                {formatPrice(product.price)}
              </p>
              <p className="pb-1.5 text-sm text-muted">one-time license</p>
            </div>

            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted">
              {product.description}
            </p>

            <div className="mt-8">
              <ProductPurchase product={product} />
            </div>

            <ul className="mt-8 grid gap-3 border-t border-line pt-8 sm:grid-cols-3">
              <li className="flex items-start gap-2.5 text-xs leading-relaxed text-muted">
                <Download size={14} className="mt-0.5 shrink-0 text-bronze" aria-hidden />
                Instant digital delivery
              </li>
              <li className="flex items-start gap-2.5 text-xs leading-relaxed text-muted">
                <ShieldCheck size={14} className="mt-0.5 shrink-0 text-bronze" aria-hidden />
                {product.license} license
              </li>
              <li className="flex items-start gap-2.5 text-xs leading-relaxed text-muted">
                <InfinityIcon size={14} className="mt-0.5 shrink-0 text-bronze" aria-hidden />
                {product.license === "Private"
                  ? "Source files unlock after payment"
                  : "Lifetime updates included"}
              </li>
            </ul>

            <div className="mt-8 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
              <div className="border border-line bg-surface/50 px-3 py-3">
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                  Polys
                </p>
                <p className="mt-1 text-fog-soft">{product.polyCount}</p>
              </div>
              <div className="border border-line bg-surface/50 px-3 py-3">
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                  Textures
                </p>
                <p className="mt-1 text-fog-soft">{product.textureResolution}</p>
              </div>
              <div className="border border-line bg-surface/50 px-3 py-3">
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                  Engines
                </p>
                <p className="mt-1 text-fog-soft">
                  {product.engines.length} supported
                </p>
              </div>
              <div className="border border-line bg-surface/50 px-3 py-3">
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                  Formats
                </p>
                <p className="mt-1 text-fog-soft">{product.formats.length} files</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 max-w-4xl md:mt-20">
          <ProductSpecs product={product} />
        </div>
      </div>

      <RelatedProducts products={related} category={product.category} />
    </div>
  );
}
