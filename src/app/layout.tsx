import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./refinements.css";
import { Toaster } from "@/components/ui/sonner";
import { GeoSchema } from "@/components/geo/GeoSchema";
import { AnalyticsScripts } from "@/components/geo/AnalyticsScripts";
import { SITE, SITE_URL, SOCIAL_IMAGE } from "@/lib/site";

import { getPublicMarketing } from '@/lib/public-marketing';

export const revalidate = 300;

const jakartaSans = localFont({
  variable: "--font-jakarta",
  display: "swap",
  src: [
    { path: "./fonts/plus-jakarta-sans-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-800.woff2", weight: "800", style: "normal" },
  ],
});

export async function generateMetadata(): Promise<Metadata> {
  const { config } = await getPublicMarketing();
  return {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Click&Gruda — Biblioteca de Artes para Canecas | Artes Selecionadas",
    template: "%s | Click & Gruda",
  },
  description:
    "Artes para sublimação de canecas organizadas por tema, com downloads ilimitados, novidades semanais e mockup 3D. Conheça a Click & Gruda.",
  keywords: [
    "artes para canecas",
    "sublimação de canecas",
    "artes para sublimação",
    "arte sublimação caneca 21x9,5",
    "sublimação",
    "sublimadores",
    "flork",
    "artes digitais para canecas",
    "acesso vitalício artes",
    "artes sazonais canecas",
    "Click e Gruda",
  ],
  authors: [{ name: SITE.author.name, url: SITE_URL }],
  creator: SITE.author.name,
  publisher: SITE.name,
  category: "e-commerce",
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Click&Gruda — Biblioteca de Artes para Sublimação de Canecas",
    description:
      "Biblioteca de artes para canecas com curadoria e variedade de temas. Downloads ilimitados, novidades semanais e mockups 3D para quem vive de personalizados.",
    siteName: SITE.name,
    locale: "pt_BR",
    type: "website",
    url: SITE_URL,
    images: [
      {
        url: SOCIAL_IMAGE,
        width: 1200,
        height: 630,
        alt: "Click & Gruda — milhares de artes para canecas, mockup 3D e acesso vitalício por R$ 47,90",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Click & Gruda — Artes Prontas para Sublimação de Canecas",
    description:
      "Artes para canecas com curadoria, variedade de temas, atualizações semanais, downloads ilimitados e mockups 3D. Confira a oferta atual.",
    images: [SOCIAL_IMAGE],
  },
  verification: {
    ...(config.gscVerification ? { google: config.gscVerification } : {}),
    other: {
      ...(config.bingVerification ? { 'msvalidate.01': config.bingVerification } : {}),
      ...(config.metaDomainVerification ? { 'facebook-domain-verification': config.metaDomainVerification } : {}),
    },
  },
  };
}

export const viewport: Viewport = {
  themeColor: "#14171e",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { config } = await getPublicMarketing();
  return (
    <html lang="pt-BR" suppressHydrationWarning className={jakartaSans.variable}>
      <body
        className="antialiased bg-background text-foreground"
      >
        {/* Entidades da marca no HTML; schemas de conteúdo ficam em cada página. */}
        <GeoSchema socialUrls={config.socialUrls} />
        {/* IDs do Admin Master ou ambiente; scripts opcionais após consentimento. */}
        <AnalyticsScripts config={config} />
        {children}
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}
