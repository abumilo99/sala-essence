"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { requireAdmin } from "@/lib/admin/guards";
import { siteContentKeys, type SiteContent } from "@/lib/site-content-types";
import { normaliseWhatsApp } from "@/lib/site-content-types";
import { createServerSupabase } from "@/lib/supabase/server";

export type ContentFormState = { error?: string; ok?: boolean; savedAt?: string };

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function checked(formData: FormData, key: string): boolean {
  return formData.get(key) === "on" || formData.get(key) === "true";
}

function fail(error: string): ContentFormState {
  return { error };
}

function required(
  formData: FormData,
  key: string,
  label: string,
  min: number,
  max: number,
): { error: string } | { value: string } {
  const value = text(formData, key);
  if (value.length < min) return { error: `${label} is required.` };
  if (value.length > max) return { error: `${label} must be ${max} characters or less.` };
  return { value };
}

function optional(
  formData: FormData,
  key: string,
  label: string,
  max: number,
): { error: string } | { value: string } {
  const value = text(formData, key);
  if (value.length > max) return { error: `${label} must be ${max} characters or less.` };
  return { value };
}

function imageValue(
  formData: FormData,
  key: string,
  label: string,
): { error: string } | { value: string } {
  const value = text(formData, key);
  if (!value) return { value: "" };
  if (value.length > 300) return { error: `${label} path is too long.` };
  if (value.startsWith("/") || /^https:\/\//i.test(value)) return { value };
  if (/^[a-z0-9][a-z0-9/_.-]*$/i.test(value)) return { value };
  return { error: `${label} is not a valid image path.` };
}

function isEmail(value: string): boolean {
  return !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isUrl(value: string): boolean {
  return !value || /^https?:\/\/[^\s]+$/i.test(value);
}

function splitParagraphs(value: string): string[] {
  return value
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function splitLines(value: string): string[] {
  return value
    .split(/\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

const categorySlugs = ["hair-care", "perfume", "skincare"] as const;

export async function saveContentAction(
  _previous: ContentFormState,
  formData: FormData,
): Promise<ContentFormState> {
  const session = await requireAdmin();

  // Announcement
  const announcementText = optional(formData, "announcement.text", "Announcement text", 160);
  if ("error" in announcementText) return fail(announcementText.error);
  const announcementEnabled = checked(formData, "announcement.enabled");
  if (announcementEnabled && !announcementText.value) {
    return fail("Add announcement text before turning the banner on.");
  }
  const announcementHref = optional(formData, "announcement.href", "Announcement link", 300);
  if ("error" in announcementHref) return fail(announcementHref.error);
  const announcementLabel = optional(formData, "announcement.linkLabel", "Announcement link label", 60);
  if ("error" in announcementLabel) return fail(announcementLabel.error);

  // Hero
  const heroFields = {
    eyebrow: required(formData, "hero.eyebrow", "Hero eyebrow", 1, 120),
    title: required(formData, "hero.title", "Hero title", 1, 160),
    accent: required(formData, "hero.accent", "Hero accent line", 1, 160),
    body: required(formData, "hero.body", "Hero paragraph", 10, 600),
    primaryLabel: required(formData, "hero.primaryLabel", "Hero button label", 1, 60),
    primaryHref: required(formData, "hero.primaryHref", "Hero button link", 1, 300),
    secondaryLabel: required(formData, "hero.secondaryLabel", "Hero WhatsApp label", 1, 60),
  };
  for (const result of Object.values(heroFields)) {
    if ("error" in result) return fail(result.error);
  }
  const hero = Object.fromEntries(
    Object.entries(heroFields).map(([key, result]) => [key, "value" in result ? result.value : ""]),
  ) as Record<string, string>;

  // Section copy
  const collectionsFields = {
    eyebrow: required(formData, "collections.eyebrow", "Collections eyebrow", 1, 120),
    title: required(formData, "collections.title", "Collections title", 1, 160),
    body: required(formData, "collections.body", "Collections paragraph", 10, 600),
  };
  for (const result of Object.values(collectionsFields)) {
    if ("error" in result) return fail(result.error);
  }
  const collections = Object.fromEntries(
    Object.entries(collectionsFields).map(([key, result]) => [key, "value" in result ? result.value : ""]),
  ) as Record<string, string>;

  const featuredFields = {
    eyebrow: required(formData, "featured.eyebrow", "Featured eyebrow", 1, 120),
    title: required(formData, "featured.title", "Featured title", 1, 160),
    body: required(formData, "featured.body", "Featured paragraph", 10, 600),
    note: required(formData, "featured.note", "Featured note", 1, 400),
  };
  for (const result of Object.values(featuredFields)) {
    if ("error" in result) return fail(result.error);
  }
  const featured = Object.fromEntries(
    Object.entries(featuredFields).map(([key, result]) => [key, "value" in result ? result.value : ""]),
  ) as Record<string, string>;

  // Story
  const storyEyebrow = required(formData, "story.eyebrow", "Story eyebrow", 1, 120);
  if ("error" in storyEyebrow) return fail(storyEyebrow.error);
  const storyTitle = required(formData, "story.title", "Story title", 1, 160);
  if ("error" in storyTitle) return fail(storyTitle.error);
  const storyParagraphs = splitParagraphs(text(formData, "story.paragraphs"));
  if (!storyParagraphs.length) return fail("Add at least one story paragraph.");
  if (storyParagraphs.length > 6) return fail("Use six story paragraphs or fewer.");
  if (storyParagraphs.some((paragraph) => paragraph.length > 900)) {
    return fail("Each story paragraph must be 900 characters or less.");
  }
  const storyImage = imageValue(formData, "story.image", "Story photo");
  if ("error" in storyImage) return fail(storyImage.error);
  const storyAlt = required(formData, "story.imageAlt", "Story photo description", 1, 200);
  if ("error" in storyAlt) return fail(storyAlt.error);

  // Contact
  const rawWhatsApp = text(formData, "contact.whatsapp");
  const whatsapp = normaliseWhatsApp(rawWhatsApp);
  if (whatsapp.length < 10 || whatsapp.length > 15) {
    return fail("Enter a WhatsApp number with 10 to 15 digits.");
  }
  const email = optional(formData, "contact.email", "Email", 160);
  if ("error" in email) return fail(email.error);
  if (!isEmail(email.value)) return fail("Enter a valid email address, or leave it empty.");
  const instagram = optional(formData, "contact.instagram", "Instagram link", 300);
  if ("error" in instagram) return fail(instagram.error);
  if (!isUrl(instagram.value)) return fail("Enter a full https:// Instagram link, or leave it empty.");
  const instagramLabel = optional(formData, "contact.instagramLabel", "Instagram label", 80);
  if ("error" in instagramLabel) return fail(instagramLabel.error);
  const tiktok = optional(formData, "contact.tiktok", "TikTok link", 300);
  if ("error" in tiktok) return fail(tiktok.error);
  if (!isUrl(tiktok.value)) return fail("Enter a full https:// TikTok link, or leave it empty.");
  const tiktokLabel = optional(formData, "contact.tiktokLabel", "TikTok label", 80);
  if ("error" in tiktokLabel) return fail(tiktokLabel.error);
  const locations = splitLines(text(formData, "contact.locations"));
  if (!locations.length) return fail("Add at least one location.");
  if (locations.length > 5) return fail("Use five locations or fewer.");
  if (locations.some((location) => location.length > 80)) {
    return fail("Each location must be 80 characters or less.");
  }

  // Collection photos
  const collectionImages: Record<string, string> = {};
  for (const [key, label] of [
    ["hairCare", "Hair care collection photo"],
    ["perfume", "Perfume collection photo"],
    ["skincare", "Skincare collection photo"],
  ] as const) {
    const image = imageValue(formData, `collectionImages.${key}`, label);
    if ("error" in image) return fail(image.error);
    collectionImages[key] = image.value;

    const alt = required(formData, `collectionImages.${key}Alt`, `${label} description`, 1, 200);
    if ("error" in alt) return fail(alt.error);
    collectionImages[`${key}Alt`] = alt.value;
  }

  // Category intros and photos
  const categories: Record<string, Record<string, string>> = {};
  for (const slug of categorySlugs) {
    const eyebrow = required(formData, `category.${slug}.eyebrow`, `${slug} eyebrow`, 1, 120);
    if ("error" in eyebrow) return fail(eyebrow.error);
    const title = required(formData, `category.${slug}.title`, `${slug} title`, 1, 160);
    if ("error" in title) return fail(title.error);
    const intro = required(formData, `category.${slug}.intro`, `${slug} introduction`, 10, 800);
    if ("error" in intro) return fail(intro.error);
    const note = required(formData, `category.${slug}.note`, `${slug} note`, 1, 800);
    if ("error" in note) return fail(note.error);
    const image = imageValue(formData, `category.${slug}.image`, `${slug} photo`);
    if ("error" in image) return fail(image.error);
    const imageAlt = optional(formData, `category.${slug}.imageAlt`, `${slug} photo description`, 200);
    if ("error" in imageAlt) return fail(imageAlt.error);

    categories[slug] = {
      eyebrow: eyebrow.value,
      title: title.value,
      intro: intro.value,
      note: note.value,
      image: image.value,
      imageAlt: imageAlt.value,
    };
  }

  const content: SiteContent = {
    announcement: {
      enabled: announcementEnabled,
      text: announcementText.value,
      href: announcementHref.value,
      linkLabel: announcementLabel.value,
    },
    hero: hero as SiteContent["hero"],
    collections: collections as SiteContent["collections"],
    featured: featured as SiteContent["featured"],
    story: {
      eyebrow: storyEyebrow.value,
      title: storyTitle.value,
      paragraphs: storyParagraphs,
      image: storyImage.value,
      imageAlt: storyAlt.value,
    },
    contact: {
      whatsapp,
      email: email.value,
      instagram: instagram.value,
      instagramLabel: instagramLabel.value,
      tiktok: tiktok.value,
      tiktokLabel: tiktokLabel.value,
      locations,
    },
    collectionImages: {
      hairCare: collectionImages.hairCare ?? "",
      hairCareAlt: collectionImages.hairCareAlt ?? "",
      perfume: collectionImages.perfume ?? "",
      perfumeAlt: collectionImages.perfumeAlt ?? "",
      skincare: collectionImages.skincare ?? "",
      skincareAlt: collectionImages.skincareAlt ?? "",
    },
    categories: {
      "hair-care": categories["hair-care"] as SiteContent["categories"]["hair-care"],
      perfume: categories.perfume as SiteContent["categories"]["perfume"],
      skincare: categories.skincare as SiteContent["categories"]["skincare"],
    },
  };

  const now = new Date().toISOString();
  const rows = [
    { key: siteContentKeys.announcement, value: content.announcement },
    { key: siteContentKeys.hero, value: content.hero },
    { key: siteContentKeys.collections, value: content.collections },
    { key: siteContentKeys.featured, value: content.featured },
    { key: siteContentKeys.story, value: content.story },
    { key: siteContentKeys.contact, value: content.contact },
    { key: siteContentKeys.collectionImages, value: content.collectionImages },
    ...categorySlugs.map((slug) => ({
      key: siteContentKeys.category(slug),
      value: content.categories[slug],
    })),
  ].map((row) => ({
    ...row,
    updated_by: session.user?.email ?? null,
    updated_at: now,
  }));

  const supabase = await createServerSupabase();
  const { error } = await supabase
    .from("site_settings")
    .upsert(rows, { onConflict: "key" });

  if (error) {
    console.error("[admin] save website content failed", error.message);
    return fail(
      error.message.toLowerCase().includes("row-level security")
        ? "The database refused the change. Sign in again with your authenticator code."
        : "Could not save the website content. Try again.",
    );
  }

  revalidateTag("site-content");
  revalidatePath("/", "layout");
  revalidatePath("/admin/content");

  return { ok: true, savedAt: now };
}
