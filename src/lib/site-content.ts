import "server-only";

import { cache } from "react";
import type { CategorySlug } from "@/lib/catalogue";
import {
  siteContentDefaults,
  siteContentKeys,
  type CategoryContent,
  type SiteContent,
} from "@/lib/site-content-types";

/**
 * Reads editable website content from public.site_settings.
 *
 * The site_settings table is public-read. Using the REST endpoint with the publishable key keeps
 * the storefront pages static and cacheable, exactly like the catalogue loader. If the request
 * fails or a value is malformed, the approved default copy is used instead.
 */

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "") ?? "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

type SettingsRow = { key: string; value: unknown };

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

/** A string, allowing an empty value (used for links and images the owner clears). */
function optString(value: unknown, fallback: string, max = 600): string {
  if (typeof value !== "string") return fallback;
  return value.trim().slice(0, max);
}

/** Required copy: an empty saved value falls back to the approved default. */
function text(value: unknown, fallback: string, max = 600): string {
  if (typeof value !== "string") return fallback;
  const clean = value.trim().slice(0, max);
  return clean || fallback;
}

function bool(value: unknown, fallback: boolean): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function lines(value: unknown, fallback: string[], maxItems: number, max = 600): string[] {
  const items = Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : typeof value === "string"
      ? value.split(/\n{2,}/)
      : null;

  if (!items) return fallback;
  const clean = items.map((item) => item.trim().slice(0, max)).filter(Boolean);
  return clean.length ? clean.slice(0, maxItems) : fallback;
}

/** Site-relative path, https URL, or a storage object path. Empty means "no image". */
function imagePath(value: unknown, fallback: string): string {
  if (typeof value !== "string") return fallback;
  const clean = value.trim().slice(0, 300);
  if (!clean) return "";
  if (clean.startsWith("/") || /^https:\/\//i.test(clean)) return clean;
  if (/^[a-z0-9][a-z0-9/_.-]*$/i.test(clean)) return clean;
  return fallback;
}

function section(settings: Map<string, unknown>, key: string): Record<string, unknown> {
  const value = settings.get(key);
  return isRecord(value) ? value : {};
}

function readCategory(
  settings: Map<string, unknown>,
  slug: CategorySlug,
): CategoryContent {
  const fallback = siteContentDefaults.categories[slug];
  const raw = section(settings, siteContentKeys.category(slug));
  return {
    eyebrow: text(raw.eyebrow, fallback.eyebrow, 120),
    title: text(raw.title, fallback.title, 160),
    intro: text(raw.intro, fallback.intro, 800),
    note: text(raw.note, fallback.note, 800),
    image: imagePath(raw.image, fallback.image),
    imageAlt: text(raw.imageAlt, fallback.imageAlt, 200),
  };
}

function buildContent(settings: Map<string, unknown>): SiteContent {
  const d = siteContentDefaults;

  const announcement = section(settings, siteContentKeys.announcement);
  const hero = section(settings, siteContentKeys.hero);
  const collections = section(settings, siteContentKeys.collections);
  const featured = section(settings, siteContentKeys.featured);
  const story = section(settings, siteContentKeys.story);
  const contact = section(settings, siteContentKeys.contact);
  const collectionImages = section(settings, siteContentKeys.collectionImages);

  return {
    announcement: {
      enabled: bool(announcement.enabled, d.announcement.enabled),
      text: optString(announcement.text, d.announcement.text, 160),
      href: optString(announcement.href, d.announcement.href, 300),
      linkLabel: optString(announcement.linkLabel, d.announcement.linkLabel, 60),
    },
    hero: {
      eyebrow: text(hero.eyebrow, d.hero.eyebrow, 120),
      title: text(hero.title, d.hero.title, 160),
      accent: text(hero.accent, d.hero.accent, 160),
      body: text(hero.body, d.hero.body, 600),
      primaryLabel: text(hero.primaryLabel, d.hero.primaryLabel, 60),
      primaryHref: optString(hero.primaryHref, d.hero.primaryHref, 300),
      secondaryLabel: text(hero.secondaryLabel, d.hero.secondaryLabel, 60),
    },
    collections: {
      eyebrow: text(collections.eyebrow, d.collections.eyebrow, 120),
      title: text(collections.title, d.collections.title, 160),
      body: text(collections.body, d.collections.body, 600),
    },
    featured: {
      eyebrow: text(featured.eyebrow, d.featured.eyebrow, 120),
      title: text(featured.title, d.featured.title, 160),
      body: text(featured.body, d.featured.body, 600),
      note: text(featured.note, d.featured.note, 400),
    },
    story: {
      eyebrow: text(story.eyebrow, d.story.eyebrow, 120),
      title: text(story.title, d.story.title, 160),
      paragraphs: lines(story.paragraphs, d.story.paragraphs, 6, 900),
      image: imagePath(story.image, d.story.image),
      imageAlt: text(story.imageAlt, d.story.imageAlt, 200),
    },
    contact: {
      whatsapp: text(contact.whatsapp, d.contact.whatsapp, 20),
      email: text(contact.email, d.contact.email, 160),
      instagram: optString(contact.instagram, d.contact.instagram, 300),
      instagramLabel: text(contact.instagramLabel, d.contact.instagramLabel, 80),
      tiktok: optString(contact.tiktok, d.contact.tiktok, 300),
      tiktokLabel: text(contact.tiktokLabel, d.contact.tiktokLabel, 80),
      locations: lines(contact.locations, d.contact.locations, 5, 80),
    },
    collectionImages: {
      hairCare: imagePath(collectionImages.hairCare, d.collectionImages.hairCare),
      hairCareAlt: text(collectionImages.hairCareAlt, d.collectionImages.hairCareAlt, 200),
      perfume: imagePath(collectionImages.perfume, d.collectionImages.perfume),
      perfumeAlt: text(collectionImages.perfumeAlt, d.collectionImages.perfumeAlt, 200),
      skincare: imagePath(collectionImages.skincare, d.collectionImages.skincare),
      skincareAlt: text(collectionImages.skincareAlt, d.collectionImages.skincareAlt, 200),
    },
    categories: {
      "hair-care": readCategory(settings, "hair-care"),
      perfume: readCategory(settings, "perfume"),
      skincare: readCategory(settings, "skincare"),
    },
  };
}

async function fetchSettings(): Promise<Map<string, unknown> | null> {
  if (!supabaseUrl || !supabaseKey) return null;

  try {
    const response = await fetch(
      `${supabaseUrl}/rest/v1/site_settings?select=key,value`,
      {
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
        },
        next: { revalidate: 60, tags: ["site-content"] },
        signal: AbortSignal.timeout(8000),
      },
    );

    if (!response.ok) {
      console.warn(`[content] Supabase responded ${response.status}; using default copy.`);
      return null;
    }

    const rows: unknown = await response.json();
    if (!Array.isArray(rows)) return null;

    const map = new Map<string, unknown>();
    for (const row of rows as SettingsRow[]) {
      if (row && typeof row.key === "string") map.set(row.key, row.value);
    }
    return map;
  } catch (error) {
    console.warn("[content] could not read website content; using default copy.", error);
    return null;
  }
}

/** Website content with saved values merged over the approved defaults. */
export const loadSiteContent = cache(async (): Promise<SiteContent> => {
  const settings = await fetchSettings();
  if (!settings) return siteContentDefaults;
  return buildContent(settings);
});
