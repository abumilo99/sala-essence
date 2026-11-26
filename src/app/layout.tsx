import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import { CartProvider } from "@/components/cart/cart-provider";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { JsonLd } from "@/components/seo/json-ld";
import { organizationSchema, websiteSchema } from "@/lib/structured-data";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SÀLÀ ESSENCE | Hair Care, Perfume and Skincare in Nigeria",
    template: "%s | SÀLÀ ESSENCE",
  },
  description:
    "SÀLÀ ESSENCE makes its own hair care line in Nigeria, with shampoo, deep conditioner, leave-in, growth oil, growth spray and hair butter. Curated perfume and skincare are resold with their original branding. Order on WhatsApp for delivery across Nigeria, including Ilorin and Lagos.",
  keywords: [
    "SÀLÀ ESSENCE",
    "Sala Essence",
    "hair care Nigeria",
    "haircare Nigeria",
    "hair care products Nigeria",
    "hair solution",
    "hair food",
    "hair products Ilorin",
    "hair products Lagos",
    "perfume Nigeria",
    "skincare Nigeria",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "/",
    siteName: "SÀLÀ ESSENCE",
    title: "SÀLÀ ESSENCE | Hair Care, Perfume and Skincare in Nigeria",
    description:
      "Our own hair care line, plus curated perfume and skincare, with delivery across Nigeria. Order on WhatsApp.",
    images: [
      {
        url: "/brand/sala-logo-yellow.jpg",
        width: 1280,
        height: 1280,
        alt: "SÀLÀ ESSENCE logo on brand yellow",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SÀLÀ ESSENCE | Hair Care, Perfume and Skincare in Nigeria",
    description:
      "Our own hair care line, plus curated perfume and skincare, with delivery across Nigeria.",
    images: ["/brand/sala-logo-yellow.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf7ef",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG" className={`${manrope.variable} ${instrument.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-black focus:px-4 focus:py-2 focus:text-sm focus:text-cream"
        >
          Skip to content
        </a>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
