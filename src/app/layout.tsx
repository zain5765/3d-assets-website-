import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { AppShell } from "@/components/layout/AppShell";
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
      <head>
        <link
          rel="preload"
          href="/models/helmet.glb"
          as="fetch"
          crossOrigin="anonymous"
        />
      </head>
      <body className={`${display.variable} ${body.variable} antialiased`}>
        <a
          href="#main-content"
          className="absolute left-4 top-4 z-[100] -translate-y-[150%] bg-bronze px-4 py-2 text-sm font-medium text-void transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <AppShell>{children}</AppShell>
        <SpeedInsights />
      </body>
    </html>
  );
}
