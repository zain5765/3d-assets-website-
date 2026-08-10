import Link from "next/link";
import { Mail } from "lucide-react";

const exploreLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/#featured", label: "Featured assets" },
  { href: "/#best-sellers", label: "Best sellers" },
  { href: "/#new-releases", label: "New releases" },
  { href: "/#categories", label: "Categories" },
];

const studioLinks = [
  { href: "/#studio", label: "Studio standard" },
  { href: "/shop?category=characters", label: "Characters" },
  { href: "/shop?category=environments", label: "Environments" },
  { href: "/shop?category=vehicles", label: "Vehicles" },
  { href: "/shop?category=weapons", label: "Weapons" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-elevated" role="contentinfo">
      <div className="mx-auto max-w-7xl px-5 pt-14 sm:px-6 md:px-8 md:pt-20">
        <div className="grid gap-12 border-b border-line pb-12 md:grid-cols-[1.4fr_1fr_1fr_1.1fr] md:gap-10 md:pb-14">
          <div>
            <p className="font-display text-xl font-semibold tracking-[0.08em] text-fog">
              ATLAS
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              A commercial marketplace for game-ready 3D assets — authored for
              production pipelines, not portfolio screenshots.
            </p>
            <a
              href="mailto:studio@atlas.example"
              className="mt-6 inline-flex items-center gap-2 text-sm text-fog-soft transition-colors hover:text-bronze-soft"
            >
              <Mail size={15} strokeWidth={1.5} aria-hidden />
              studio@atlas.example
            </a>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
              Explore
            </p>
            <ul className="mt-5 space-y-3 text-sm text-fog-soft">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-bronze-soft"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
              Library
            </p>
            <ul className="mt-5 space-y-3 text-sm text-fog-soft">
              {studioLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-bronze-soft"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
              Delivery
            </p>
            <p className="mt-5 text-sm leading-relaxed text-fog-soft">
              FBX · GLB · OBJ · BLEND · USDZ
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Production PBR maps, LODs, and collision meshes included where
              specified on each listing.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ATLAS. All rights reserved.</p>
          <p>Frontend preview — commerce coming soon.</p>
        </div>
      </div>
    </footer>
  );
}
