import { Check, FileBox, Layers3, MonitorPlay, Scale, Grid3x3 } from "lucide-react";
import { FORMAT_GUIDES } from "@/data/formats";
import type { Product } from "@/types/product";

interface ProductSpecsProps {
  product: Product;
}

const licenseCopy: Record<Product["license"], string> = {
  "Royalty-Free": "Use in unlimited commercial games and shipped titles.",
  Commercial: "Commercial use with credit-free distribution rights.",
  "Extended Studio": "Studio-wide seats, white-label, and multi-title use.",
  Private:
    "Rotate the public web preview on this page. Full GLB, FBX, OBJ, and Blender source files stay on the server and unlock only after payment.",
};

export function ProductSpecs({ product }: ProductSpecsProps) {
  const specs = [
    {
      icon: Grid3x3,
      label: "Polygon count",
      value: product.polyCount,
    },
    {
      icon: Layers3,
      label: "Texture resolution",
      value: product.textureResolution,
    },
    {
      icon: MonitorPlay,
      label: "Supported engines",
      value: product.engines.join(" · "),
    },
    {
      icon: FileBox,
      label: "File formats",
      value: product.formats.join(" · "),
    },
    {
      icon: Scale,
      label: "License",
      value: product.license,
      detail: licenseCopy[product.license],
    },
  ];

  return (
    <section className="border-t border-line pt-10">
      <h2 className="font-display text-xl font-medium tracking-[-0.02em] text-fog">
        Technical specs
      </h2>

      <dl className="mt-6 grid gap-3 sm:grid-cols-2">
        {specs.map((spec) => (
          <div
            key={spec.label}
            className="surface-card px-5 py-4 transition-[border-color] duration-300 hover:border-line-strong"
          >
            <dt className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-muted">
              <spec.icon size={13} className="text-bronze" strokeWidth={1.5} />
              {spec.label}
            </dt>
            <dd className="mt-2.5 text-sm text-fog-soft">{spec.value}</dd>
            {"detail" in spec && spec.detail ? (
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                {spec.detail}
              </p>
            ) : null}
          </div>
        ))}
      </dl>

      <div className="mt-10">
        <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-fog">
          Included formats
        </h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {product.formats.map((format) => {
            const guide = FORMAT_GUIDES[format];
            return (
              <li
                key={format}
                className="surface-card px-5 py-4 transition-[border-color] duration-300 hover:border-line-strong"
              >
                <p className="text-[11px] uppercase tracking-[0.18em] text-bronze-soft">
                  {guide.label}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-fog-soft">
                  {guide.summary}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {guide.usedFor}
                </p>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-6">
        <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
          Included maps
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {product.maps.map((map) => (
            <li
              key={map}
              className="inline-flex items-center gap-1.5 border border-line bg-surface px-3 py-1.5 text-xs text-fog-soft"
            >
              <Check size={12} className="text-bronze" strokeWidth={1.75} />
              {map}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
