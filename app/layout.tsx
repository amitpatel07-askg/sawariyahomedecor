import type { Metadata, Viewport } from "next";
import { Manrope, Marcellus } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const heading = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-head", display: "swap" });
const body = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Sawariya Home Decor, Pipariya | False Ceiling, TV Units & Home Interiors",
    template: "%s | Sawariya Home Decor",
  },
  description:
    "Sawariya Home Decor, Hatwas, Pipariya (Madhya Pradesh) – false ceiling (gypsum & POP), TV unit design, modular kitchens, wardrobes, wall panelling, curtains and complete home interiors. Free site visit and quotation.",
  keywords: [
    "false ceiling Pipariya", "POP ceiling Pipariya", "TV unit design Pipariya", "modular kitchen Pipariya",
    "home interior Pipariya", "interior designer Pipariya", "wall panelling", "Sawariya Home Decor",
  ],
  openGraph: {
    title: "Sawariya Home Decor, Pipariya – Home Interiors",
    description: "False ceiling, TV units, modular kitchens, wardrobes and complete home interiors in Pipariya, Madhya Pradesh.",
    url: SITE.url,
    siteName: SITE.name,
    images: ["/images/hero-living.jpg"],
    locale: "en_IN",
    type: "website",
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#1f1c19" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
