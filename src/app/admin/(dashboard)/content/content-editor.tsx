"use client";

import Image from "next/image";
import { useActionState, useRef, useState, type ChangeEvent } from "react";
import { SubmitButton } from "@/components/admin/submit-button";
import {
  checkboxClass,
  helpClass,
  inputClass,
  labelClass,
  panelClass,
  textareaClass,
} from "@/components/admin/form-styles";
import { publicStorageUrl } from "@/lib/image-url";
import { createBrowserSupabase } from "@/lib/supabase/client";
import type { SiteContent } from "@/lib/site-content-types";
import { saveContentAction, type ContentFormState } from "./actions";

const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className={labelClass}>
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      {hint ? <p className={helpClass}>{hint}</p> : null}
    </div>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className={panelClass}>
      <h2 className="font-display text-2xl">{title}</h2>
      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">{description}</p>
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  );
}

function UploadField({
  name,
  altName,
  label,
  hint,
  path,
  alt,
}: {
  name: string;
  altName: string;
  label: string;
  hint: string;
  path: string;
  alt: string;
}) {
  const [value, setValue] = useState(path);
  const [altValue, setAltValue] = useState(alt);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  async function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setError(null);
    setNotice(null);

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Use a JPG, PNG or WebP photo.");
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setError("That photo is larger than 8 MB. Resize it and try again.");
      return;
    }

    setBusy(true);
    try {
      const extension = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
      const objectPath = `content/${crypto.randomUUID()}.${extension}`;

      const supabase = createBrowserSupabase();
      const { error: uploadError } = await supabase.storage
        .from("site-images")
        .upload(objectPath, file, { contentType: file.type, upsert: false });

      if (uploadError) {
        setError(
          uploadError.message.toLowerCase().includes("policy") ||
            uploadError.message.toLowerCase().includes("row-level")
            ? "The upload was refused. Apply the step 3 database file, then sign in again with your authenticator code."
            : "Could not upload the photo. Check your connection and try again.",
        );
        return;
      }

      setValue(objectPath);
      if (!altValue.trim()) setAltValue(label);
      setNotice("Photo uploaded. Save the page to publish it.");
      if (fileInput.current) fileInput.current.value = "";
    } catch {
      setError("Could not upload the photo. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-xl border border-line bg-white p-4">
      <p className={labelClass}>{label}</p>
      <p className={helpClass}>{hint}</p>

      <div className="mt-3 grid gap-4 sm:grid-cols-[160px_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-sand">
          {value ? (
            <Image
              src={publicStorageUrl(value, "site-images")}
              alt=""
              fill
              sizes="160px"
              className="object-cover"
            />
          ) : (
            <span className="grid h-full place-items-center px-2 text-center text-[0.625rem] uppercase tracking-wide text-muted">
              No photo
            </span>
          )}
        </div>

        <div className="space-y-3">
          <input type="hidden" name={name} value={value} />
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <input
              ref={fileInput}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleUpload}
              disabled={busy}
              className="block w-full text-sm text-muted file:mr-3 file:rounded-sm file:border-0 file:bg-black file:px-3 file:py-2 file:text-[0.6875rem] file:font-semibold file:uppercase file:tracking-wide file:text-cream hover:file:bg-brand hover:file:text-black"
            />
            {busy ? <span className="text-xs text-muted">Uploading...</span> : null}
          </div>

          <div>
            <label htmlFor={`${name}-alt`} className={labelClass}>
              Photo description
            </label>
            <input
              id={`${name}-alt`}
              name={altName}
              value={altValue}
              onChange={(event) => setAltValue(event.target.value)}
              maxLength={200}
              className={`${inputClass} mt-1.5`}
            />
          </div>

          {value ? (
            <button
              type="button"
              onClick={() => setValue("")}
              className="text-xs font-semibold uppercase tracking-wide text-muted underline underline-offset-4 hover:text-black"
            >
              Remove photo
            </button>
          ) : null}

          {error ? <p className="text-xs text-red-700">{error}</p> : null}
          {notice ? <p className="text-xs text-green-800">{notice}</p> : null}
        </div>
      </div>
    </div>
  );
}

export function ContentEditor({ content }: { content: SiteContent }) {
  const [state, formAction] = useActionState(saveContentAction, {} as ContentFormState);

  const categoryLabels: Record<string, string> = {
    "hair-care": "Hair care",
    perfume: "Perfume",
    skincare: "Skincare",
  };

  return (
    <form action={formAction} className="space-y-6">
      {state.error ? (
        <p role="alert" className="rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
          {state.error}
        </p>
      ) : null}
      {state.ok ? (
        <p role="status" className="rounded-md border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-900">
          Website content saved. The public pages have been refreshed.
        </p>
      ) : null}

      <Section
        title="Announcement"
        description="A short line at the very top of every storefront page. Leave it off when there is nothing to announce."
      >
        <label className="flex items-start gap-3 rounded-md border border-line bg-white p-4">
          <input
            type="checkbox"
            name="announcement.enabled"
            defaultChecked={content.announcement.enabled}
            className={`${checkboxClass} mt-0.5`}
          />
          <span className="text-sm">
            <span className="font-semibold">Show the announcement bar</span>
            <span className="mt-1 block text-xs leading-relaxed text-muted">
              It appears above the header in brand yellow.
            </span>
          </span>
        </label>

        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Announcement text" htmlFor="announcement.text" hint="Up to 160 characters.">
            <input
              id="announcement.text"
              name="announcement.text"
              defaultValue={content.announcement.text}
              maxLength={160}
              className={inputClass}
              placeholder="Free delivery in Ilorin this week"
            />
          </Field>
          <Field label="Link label" htmlFor="announcement.linkLabel" hint="Optional. Shown after the text.">
            <input
              id="announcement.linkLabel"
              name="announcement.linkLabel"
              defaultValue={content.announcement.linkLabel}
              maxLength={60}
              className={inputClass}
              placeholder="Shop now"
            />
          </Field>
          <div className="md:col-span-2">
            <Field
              label="Link address"
              htmlFor="announcement.href"
              hint="A page such as /shop, or a full https:// address."
            >
              <input
                id="announcement.href"
                name="announcement.href"
                defaultValue={content.announcement.href}
                maxLength={300}
                className={inputClass}
                placeholder="/shop"
              />
            </Field>
          </div>
        </div>
      </Section>

      <Section
        title="Homepage hero"
        description="The first screen on the home page. Keep the promise factual: own hair care, curated perfume and skincare, delivery across Nigeria."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Eyebrow" htmlFor="hero.eyebrow">
            <input
              id="hero.eyebrow"
              name="hero.eyebrow"
              defaultValue={content.hero.eyebrow}
              maxLength={120}
              className={inputClass}
            />
          </Field>
          <Field label="Button label" htmlFor="hero.primaryLabel">
            <input
              id="hero.primaryLabel"
              name="hero.primaryLabel"
              defaultValue={content.hero.primaryLabel}
              maxLength={60}
              className={inputClass}
            />
          </Field>
          <div className="md:col-span-2">
            <Field label="Main headline" htmlFor="hero.title" hint="The first part of the headline.">
              <input
                id="hero.title"
                name="hero.title"
                defaultValue={content.hero.title}
                maxLength={160}
                className={inputClass}
              />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field
              label="Headline accent"
              htmlFor="hero.accent"
              hint="Shown in brand yellow after the main headline."
            >
              <input
                id="hero.accent"
                name="hero.accent"
                defaultValue={content.hero.accent}
                maxLength={160}
                className={inputClass}
              />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field label="Hero paragraph" htmlFor="hero.body">
              <textarea
                id="hero.body"
                name="hero.body"
                rows={4}
                maxLength={600}
                defaultValue={content.hero.body}
                className={textareaClass}
              />
            </Field>
          </div>
          <Field label="Button link" htmlFor="hero.primaryHref" hint="For example /hair-care or #featured.">
            <input
              id="hero.primaryHref"
              name="hero.primaryHref"
              defaultValue={content.hero.primaryHref}
              maxLength={300}
              className={inputClass}
            />
          </Field>
          <Field
            label="WhatsApp button label"
            htmlFor="hero.secondaryLabel"
            hint="The number is taken from the contact section below."
          >
            <input
              id="hero.secondaryLabel"
              name="hero.secondaryLabel"
              defaultValue={content.hero.secondaryLabel}
              maxLength={60}
              className={inputClass}
            />
          </Field>
        </div>
      </Section>

      <Section
        title="Collections"
        description="The heading above the three collection tiles."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Eyebrow" htmlFor="collections.eyebrow">
            <input
              id="collections.eyebrow"
              name="collections.eyebrow"
              defaultValue={content.collections.eyebrow}
              maxLength={120}
              className={inputClass}
            />
          </Field>
          <Field label="Heading" htmlFor="collections.title">
            <input
              id="collections.title"
              name="collections.title"
              defaultValue={content.collections.title}
              maxLength={160}
              className={inputClass}
            />
          </Field>
          <div className="md:col-span-2">
            <Field label="Paragraph" htmlFor="collections.body">
              <textarea
                id="collections.body"
                name="collections.body"
                rows={3}
                maxLength={600}
                defaultValue={content.collections.body}
                className={textareaClass}
              />
            </Field>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <UploadField
            name="collectionImages.hairCare"
            altName="collectionImages.hairCareAlt"
            label="Hair care collection photo"
            hint="Default: the SÀLÀ ESSENCE hair care range."
            path={content.collectionImages.hairCare}
            alt={content.collectionImages.hairCareAlt}
          />
          <UploadField
            name="collectionImages.perfume"
            altName="collectionImages.perfumeAlt"
            label="Perfume collection photo"
            hint="Keep the original brand and packaging visible."
            path={content.collectionImages.perfume}
            alt={content.collectionImages.perfumeAlt}
          />
          <UploadField
            name="collectionImages.skincare"
            altName="collectionImages.skincareAlt"
            label="Skincare collection photo"
            hint="Keep the original brand and packaging visible."
            path={content.collectionImages.skincare}
            alt={content.collectionImages.skincareAlt}
          />
        </div>
      </Section>

      <Section
        title="Featured hair care"
        description="The heading and note above the hair care product row on the home page."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Eyebrow" htmlFor="featured.eyebrow">
            <input
              id="featured.eyebrow"
              name="featured.eyebrow"
              defaultValue={content.featured.eyebrow}
              maxLength={120}
              className={inputClass}
            />
          </Field>
          <Field label="Heading" htmlFor="featured.title">
            <input
              id="featured.title"
              name="featured.title"
              defaultValue={content.featured.title}
              maxLength={160}
              className={inputClass}
            />
          </Field>
          <div className="md:col-span-2">
            <Field label="Paragraph" htmlFor="featured.body">
              <textarea
                id="featured.body"
                name="featured.body"
                rows={3}
                maxLength={600}
                defaultValue={content.featured.body}
                className={textareaClass}
              />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field label="Note under the products" htmlFor="featured.note">
              <textarea
                id="featured.note"
                name="featured.note"
                rows={2}
                maxLength={400}
                defaultValue={content.featured.note}
                className={textareaClass}
              />
            </Field>
          </div>
        </div>
      </Section>

      <Section
        title="Our story"
        description="The story block on the home page, with its photo."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Eyebrow" htmlFor="story.eyebrow">
            <input
              id="story.eyebrow"
              name="story.eyebrow"
              defaultValue={content.story.eyebrow}
              maxLength={120}
              className={inputClass}
            />
          </Field>
          <Field label="Heading" htmlFor="story.title">
            <input
              id="story.title"
              name="story.title"
              defaultValue={content.story.title}
              maxLength={160}
              className={inputClass}
            />
          </Field>
          <div className="md:col-span-2">
            <Field
              label="Story paragraphs"
              htmlFor="story.paragraphs"
              hint="Separate paragraphs with a blank line. Up to six paragraphs."
            >
              <textarea
                id="story.paragraphs"
                name="story.paragraphs"
                rows={8}
                defaultValue={content.story.paragraphs.join("\n\n")}
                className={textareaClass}
              />
            </Field>
          </div>
        </div>

        <UploadField
          name="story.image"
          altName="story.imageAlt"
          label="Story photo"
          hint="A clear photo of the products, not a sample or stock image."
          path={content.story.image}
          alt={content.story.imageAlt}
        />
      </Section>

      {(["hair-care", "perfume", "skincare"] as const).map((slug) => {
        const category = content.categories[slug];
        return (
          <Section
            key={slug}
            title={`${categoryLabels[slug]} page introduction`}
            description="The heading and opening text on the category page, plus an optional banner photo."
          >
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Eyebrow" htmlFor={`category.${slug}.eyebrow`}>
                <input
                  id={`category.${slug}.eyebrow`}
                  name={`category.${slug}.eyebrow`}
                  defaultValue={category.eyebrow}
                  maxLength={120}
                  className={inputClass}
                />
              </Field>
              <Field label="Heading" htmlFor={`category.${slug}.title`}>
                <input
                  id={`category.${slug}.title`}
                  name={`category.${slug}.title`}
                  defaultValue={category.title}
                  maxLength={160}
                  className={inputClass}
                />
              </Field>
              <div className="md:col-span-2">
                <Field label="Opening paragraph" htmlFor={`category.${slug}.intro`}>
                  <textarea
                    id={`category.${slug}.intro`}
                    name={`category.${slug}.intro`}
                    rows={4}
                    maxLength={800}
                    defaultValue={category.intro}
                    className={textareaClass}
                  />
                </Field>
              </div>
              <div className="md:col-span-2">
                <Field label="Small note" htmlFor={`category.${slug}.note`}>
                  <textarea
                    id={`category.${slug}.note`}
                    name={`category.${slug}.note`}
                    rows={3}
                    maxLength={800}
                    defaultValue={category.note}
                    className={textareaClass}
                  />
                </Field>
              </div>
            </div>

            <UploadField
              name={`category.${slug}.image`}
              altName={`category.${slug}.imageAlt`}
              label="Category banner photo"
              hint="Optional. A wide photo works best. Leave empty to show text only."
              path={category.image}
              alt={category.imageAlt}
            />
          </Section>
        );
      })}

      <Section
        title="Contact links"
        description="Used in the header, footer, contact section and every WhatsApp button, including orders."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="WhatsApp number"
            htmlFor="contact.whatsapp"
            hint="Nigerian numbers may start with 0; it is converted to 234 automatically."
          >
            <input
              id="contact.whatsapp"
              name="contact.whatsapp"
              defaultValue={content.contact.whatsapp}
              maxLength={20}
              className={inputClass}
              placeholder="0803 123 4567"
            />
          </Field>
          <Field label="Public email" htmlFor="contact.email">
            <input
              id="contact.email"
              name="contact.email"
              type="email"
              defaultValue={content.contact.email}
              maxLength={160}
              className={inputClass}
            />
          </Field>
          <Field label="Instagram link" htmlFor="contact.instagram">
            <input
              id="contact.instagram"
              name="contact.instagram"
              defaultValue={content.contact.instagram}
              maxLength={300}
              className={inputClass}
            />
          </Field>
          <Field label="Instagram label" htmlFor="contact.instagramLabel">
            <input
              id="contact.instagramLabel"
              name="contact.instagramLabel"
              defaultValue={content.contact.instagramLabel}
              maxLength={80}
              className={inputClass}
            />
          </Field>
          <Field label="TikTok link" htmlFor="contact.tiktok">
            <input
              id="contact.tiktok"
              name="contact.tiktok"
              defaultValue={content.contact.tiktok}
              maxLength={300}
              className={inputClass}
            />
          </Field>
          <Field label="TikTok label" htmlFor="contact.tiktokLabel">
            <input
              id="contact.tiktokLabel"
              name="contact.tiktokLabel"
              defaultValue={content.contact.tiktokLabel}
              maxLength={80}
              className={inputClass}
            />
          </Field>
          <div className="md:col-span-2">
            <Field
              label="Locations"
              htmlFor="contact.locations"
              hint="One location per line. Up to five."
            >
              <textarea
                id="contact.locations"
                name="contact.locations"
                rows={3}
                defaultValue={content.contact.locations.join("\n")}
                className={textareaClass}
              />
            </Field>
          </div>
        </div>
      </Section>

      <div className="sticky bottom-0 -mx-4 flex flex-wrap items-center gap-3 border-t border-line bg-sand/95 px-4 py-4 backdrop-blur sm:-mx-6 sm:px-6">
        <SubmitButton pendingText="Saving...">Save website content</SubmitButton>
        <span className="text-xs text-muted">
          Changes go live on the storefront when you save.
        </span>
      </div>
    </form>
  );
}
