/**
 * Public business configuration.
 *
 * Values come from environment variables so that the owner can correct them
 * without a code change. Nothing here is invented: unset values render as
 * "not yet published" states instead of placeholder contact details.
 */

const rawWhatsApp = process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP?.trim() ?? "";
const whatsappDigits = rawWhatsApp.replace(/[^\d]/g, "");

/**
 * Canonical origin for the public site. Set NEXT_PUBLIC_SITE_URL to the real
 * domain in production; the localhost fallback is only for local builds.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000"
).replace(/\/+$/, "");

/** Turns a site-relative path into an absolute URL for metadata and JSON-LD. */
export function absoluteUrl(path = "/"): string {
  return new URL(path, `${siteUrl}/`).toString();
}

export const site = {
  name: "SÀLÀ ESSENCE",
  shortName: "SÀLÀ",
  description:
    "SÀLÀ ESSENCE makes its own hair care line and curates perfume and skincare, with nationwide delivery across Nigeria.",
  whatsappDigits,
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ?? "",
  instagramUrl:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() ??
    "https://www.instagram.com/sala_essence_/",
  tiktokUrl: process.env.NEXT_PUBLIC_TIKTOK_URL?.trim() ?? "",
  locations: ["Ilorin, Kwara State", "Oríle Iganmu, Lagos"],
} as const;

/** Formats 2347084003218 as +234 708 400 3218. Returns "" when unset. */
export function formatWhatsApp(digits: string): string {
  if (digits.length !== 13 || !digits.startsWith("234")) return digits ? `+${digits}` : "";
  return `+${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 9)} ${digits.slice(9)}`;
}

/** Click-to-chat URL for a given number, or null when it is empty. */
export function waLinkFor(digits: string, message?: string): string | null {
  if (!digits) return null;
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Click-to-chat URL from the environment number, or null when it is not configured. */
export function whatsappLink(message?: string): string | null {
  return waLinkFor(site.whatsappDigits, message);
}

export const navigation = [
  { label: "Shop all", href: "/shop" },
  { label: "Hair care", href: "/hair-care" },
  { label: "Perfume", href: "/perfume" },
  { label: "Skincare", href: "/skincare" },
  { label: "Feedback", href: "/feedback" },
  { label: "Our story", href: "/#story" },
  { label: "Contact", href: "/#contact" },
] as const;
