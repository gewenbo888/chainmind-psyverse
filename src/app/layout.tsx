import type { Metadata } from "next";
import { Outfit, Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { CMProvider } from "@/lib/providers";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chainmind.psyverse.fun"),
  title: "ChainMind — cognitive system for blockchain security, architecture, and trust | 链脑",
  description:
    "An interactive system for security reasoning across blockchain architectures. Compare trust models, simulate cross-chain flows, replay historic exploits, and see where math protects you — and where you are simply trusting people.",
  keywords: [
    "blockchain security",
    "trust assumptions",
    "cross-chain bridge security",
    "rollup architecture",
    "ZK proof system",
    "trust model analysis",
    "bridge hack database",
    "Psy Protocol",
    "blockchain trust matrix",
    "区块链安全",
    "信任模型",
    "跨链桥",
    "ZK 证明",
    "Psyverse",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
    types: { "text/plain": "/llms.txt" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "ChainMind · 链脑" }],
    title: "ChainMind — where does the safety actually come from?",
    description:
      "An interactive system for blockchain security and trust analysis.",
    url: "https://chainmind.psyverse.fun/",
    siteName: "ChainMind",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "ChainMind — where does the safety actually come from?",
    description: "Architecture, trust, risks, simulation. Psy as case study.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#08090F" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ChainMind — 链脑",
    url: "https://chainmind.psyverse.fun/",
    applicationCategory: "SecurityApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    inLanguage: ["en", "zh-CN"],
    description:
      "Interactive cognitive system for blockchain security, trust assumptions, cross-chain risk simulation, and Psy Protocol architecture.",
    author: {
      "@type": "Person",
      name: "Gewenbo",
      url: "https://psyverse.fun",
      sameAs: ["https://psyverse.fun/payment", "https://psyverse.fun/pay"],
    },
    isPartOf: { "@type": "WebSite", name: "Psyverse", url: "https://psyverse.fun/" },
    relatedLink: [
      "https://bluefruit.psyverse.fun/",
      "https://ai-for-money.psyverse.fun/",
      "https://potential.psyverse.fun/",
      "https://sovereignty.psyverse.fun/",
      "https://meaning.psyverse.fun/",
      "https://platforms.psyverse.fun/",
      "https://psyverse-os.psyverse.fun/",
      "https://genesis.psyverse.fun/",
      "https://aha.psyverse.fun/",
      "https://architect.psyverse.fun/",
      "https://convergence.psyverse.fun/",
      "https://ideaspace.psyverse.fun/",
      "https://ledger.psyverse.fun/",
      "https://litho.psyverse.fun/",
      "https://sovereign-ai.psyverse.fun/",
      "https://sovereign-ai.psyverse.fun/sample",
      "https://psyverse.fun/atlas",
      "https://psyverse.fun/pay?src=chainmind-psyverse",
      "https://psyverse.fun/pay?src=chainmind-psyverse&sku=sovereign-ai",
      "https://psyverse.fun/payment?src=chainmind-psyverse",
      "https://psyverse.fun/payment.json",
    ],
  };

  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <CMProvider>
          <Nav />
          {children}
          <Footer />
        </CMProvider>
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
