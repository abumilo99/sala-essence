import type { CategorySlug } from "@/lib/catalogue";
import { site } from "@/lib/site";

/**
 * Digits for wa.me links. Nigerian numbers entered with a leading zero are converted to the
 * 234 country code; anything already international is kept.
 */
export function normaliseWhatsApp(value: string): string {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = `234${digits.slice(1)}`;
  else if (digits.length === 10) digits = `234${digits}`;
  return digits;
}

/**
 * Editable website content.
 *
 * The defaults below are the copy that is already live, so nothing changes on the site until
 * the owner edits a field. Saved values live in public.site_settings, one row per section.
 * Images are either site paths ("/products/...") or objects in the "site-images" bucket.
 */

export type AnnouncementContent = {
  enabled: boolean;
  text: string;
  href: string;
  linkLabel: string;
};

export type HeroContent = {
  eyebrow: string;
  title: string;
  accent: string;
  body: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
};

export type SectionCopy = {
  eyebrow: string;
  title: string;
  body: string;
};

export type FeaturedContent = SectionCopy & { note: string };

export type StoryContent = {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
};

export type ContactContent = {
  whatsapp: string;
  email: string;
  instagram: string;
  instagramLabel: string;
  tiktok: string;
  tiktokLabel: string;
  locations: string[];
};

export type CollectionImages = {
  hairCare: string;
  hairCareAlt: string;
  perfume: string;
  perfumeAlt: string;
  skincare: string;
  skincareAlt: string;
};

export type CategoryContent = {
  eyebrow: string;
  title: string;
  intro: string;
  note: string;
  image: string;
  imageAlt: string;
};

export type SiteContent = {
  announcement: AnnouncementContent;
  hero: HeroContent;
  collections: SectionCopy;
  featured: FeaturedContent;
  story: StoryContent;
  contact: ContactContent;
  collectionImages: CollectionImages;
  categories: Record<CategorySlug, CategoryContent>;
};

/** Row keys in public.site_settings. */
export const siteContentKeys = {
  announcement: "announcement",
  hero: "home.hero",
  collections: "home.collections",
  featured: "home.featured",
  story: "home.story",
  contact: "home.contact",
  collectionImages: "home.collection_images",
  category: (slug: CategorySlug) => `category.${slug}`,
} as const;

export const siteContentDefaults: SiteContent = {
  announcement: {
    enabled: false,
    text: "",
    href: "",
    linkLabel: "",
  },
  hero: {
    eyebrow: "Beauty & Lifestyle · Nationwide delivery",
    title: "Hair care, perfume and skincare.",
    accent: "made for everyday elegance.",
    body: "SÀLÀ ESSENCE makes its own hair care line and curates perfume and skincare from external brands. Start with our hair care, made for HIM & HER and for all hair types, and order in a few simple steps on WhatsApp.",
    primaryLabel: "Explore hair care",
    primaryHref: "#featured",
    secondaryLabel: "Talk to us on WhatsApp",
  },
  collections: {
    eyebrow: "Collections",
    title: "Shop by collection",
    body: "Our own hair care line sits alongside a curated selection of perfumes and skincare from external brands. Each collection is presented for what it is.",
  },
  featured: {
    eyebrow: "Our own line · Hair care",
    title: "Everyday care, from cleanse to finish",
    body: "Made by SÀLÀ ESSENCE for HIM & HER and for all hair types. Perfume and skincare are curated from external brands and labelled separately.",
    note: "Hair care prices are taken from the owner's current price list. Sizes and availability are confirmed on WhatsApp.",
  },
  story: {
    eyebrow: "Our story",
    title: "A beauty house built around everyday care",
    paragraphs: [
      "SÀLÀ ESSENCE is a beauty and lifestyle brand. Our own line is hair care, made for HIM & HER and for all hair types, with a routine that moves from cleansing to conditioning to daily care. We also curate perfumes and skincare from external brands, and present those products with their original branding.",
      "We serve customers across Nigeria with nationwide delivery, and take orders directly on WhatsApp so that every order is confirmed by a real person.",
    ],
    image: "/products/original/hair-care/IMG-20261119-WA0002.jpg",
    imageAlt: "SÀLÀ ESSENCE hair care products",
  },
  contact: {
    whatsapp: site.whatsappDigits,
    email: site.contactEmail || "Salaessence18@gmail.com",
    instagram: site.instagramUrl || "https://www.instagram.com/sala_essence_/",
    instagramLabel: "@sala_essence_",
    tiktok: site.tiktokUrl || "https://www.tiktok.com/@sala_essence",
    tiktokLabel: "@sala_essence",
    locations: [...site.locations],
  },
  collectionImages: {
    hairCare: "/products/original/hair-care/IMG-20261119-WA0003.jpg",
    hairCareAlt: "The SÀLÀ ESSENCE hair care range arranged together",
    perfume: "/products/original/perfume/IMG-20261119-WA0057.jpg",
    perfumeAlt: "A Lattafa Fakhar perfume bottle and its gold box",
    skincare: "/products/original/skincare/skincare.jpg",
    skincareAlt: "Estelin Turmeric + Vitamin C toner, cream and serum range",
  },
  categories: {
    "hair-care": {
      eyebrow: "Hair care · Made by SÀLÀ ESSENCE",
      title: "Hair care made in Nigeria, for all hair types",
      intro:
        "Our own line covers the everyday steps: shampoo, deep conditioner, leave-in conditioner, hair growth oil, growth spray and hair butter. It is made for HIM & HER and for all hair types.",
      note: "Prices come from the owner's current price list and are labelled Confirmed price. Delivery, availability and payment are agreed on WhatsApp.",
      image: "",
      imageAlt: "",
    },
    perfume: {
      eyebrow: "Perfume · Curated resale",
      title: "Perfume, curated from external houses",
      intro:
        "SÀLÀ ESSENCE resells these perfumes. We do not make them, and each listing names the manufacturer. Original brands and packaging are preserved.",
      note: "Prices are researched references, not confirmed selling prices. The final price, availability and delivery are agreed on WhatsApp.",
      image: "",
      imageAlt: "",
    },
    skincare: {
      eyebrow: "Skincare · Curated resale",
      title: "Skincare, curated from external brands",
      intro:
        "SÀLÀ ESSENCE resells these skincare products. We do not make them, and each listing names the manufacturer. Original branding and packaging are preserved.",
      note: "Prices are researched references, not confirmed selling prices. The final price, availability and delivery are agreed on WhatsApp.",
      image: "",
      imageAlt: "",
    },
  },
};
