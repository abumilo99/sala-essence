import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import { CartProvider } from "@/components/cart/cart-provider";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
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
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "SÀLÀ ESSENCE — Hair Care, Perfume & Skincare",
    template: "%s | SÀLÀ ESSENCE",
  },
  description:
    "SÀLÀ ESSENCE makes its own hair care line and curates perfume and skincare, with nationwide delivery across Nigeria.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "SÀLÀ ESSENCE — Hair Care, Perfume & Skincare",
    description:
      "Hair care solutions, perfumes and skincare from SÀLÀ ESSENCE, with nationwide delivery across Nigeria.",
    type: "website",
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
        <div className="bg-brand px-4 py-2 text-center text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-black">
          Design preview · Draft copy · Ordering is not live yet
        </div>
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
