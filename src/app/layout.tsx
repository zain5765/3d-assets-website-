import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display-family",
  display: "swap",
});

const body = Figtree({
  subsets: ["latin"],
  variable: "--font-body-family",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ATLAS — Premium Game-Ready 3D Models",
    template: "%s · ATLAS",
  },
  description:
    "ATLAS is a premium marketplace for game-ready 3D models and assets — clean topology, production maps, and engine-ready formats for Unity, Unreal, Godot, and Blender.",
  applicationName: "ATLAS",
  keywords: [
    "3D models",
    "game assets",
    "game-ready",
    "FBX",
    "GLB",
    "Unity",
    "Unreal Engine",
    "Godot",
    "PBR",
    "marketplace",
  ],
  authors: [{ name: "ATLAS" }],
  creator: "ATLAS",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "ATLAS",
    title: "ATLAS — Premium Game-Ready 3D Models",
    description:
      "Production-ready 3D assets for studios and indie teams. Clean topology, PBR maps, and engine-ready formats.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ATLAS — Premium Game-Ready 3D Models",
    description:
      "Production-ready 3D assets for studios and indie teams. Clean topology, PBR maps, and engine-ready formats.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${display.variable} ${body.variable} antialiased`}>
        <a
          href="#main-content"
          className="absolute left-4 top-4 z-[100] -translate-y-[150%] bg-bronze px-4 py-2 text-sm font-medium text-void transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <div className="relative min-h-screen overflow-x-hidden bg-canvas">
          <div className="noise-veil pointer-events-none absolute inset-0 z-50" aria-hidden />
          <SiteHeader />
          <main id="main-content" className="page-shell outline-none" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
