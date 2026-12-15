import type { Metadata } from "next";
import { loadSiteContent } from "@/lib/site-content";
import { ContentEditor } from "./content-editor";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Website content",
  robots: { index: false, follow: false },
};

export default async function AdminContentPage() {
  const content = await loadSiteContent();

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow text-muted">Storefront</p>
        <h1 className="mt-3 font-display text-4xl leading-[1.05] md:text-5xl">Website content</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          Edit the copy, contact links and photos customers see. The logo, the yellow and black
          identity, the own-brand and resale rule, and the legal wording stay fixed. Only facts
          you can confirm belong here.
        </p>
      </div>

      <div className="rounded-2xl border border-line bg-cream p-5 text-sm leading-relaxed text-muted">
        <p>
          <strong className="text-black">Photos:</strong> original photos are never overwritten.
          Each upload is a new file in the site photos bucket, and removing a photo from this page
          only unpublishes it.
        </p>
        <p className="mt-2">
          <strong className="text-black">Perfume and skincare:</strong> keep their original
          branding. Never describe a resale product as made by SÀLÀ ESSENCE.
        </p>
      </div>

      <ContentEditor content={content} />
    </div>
  );
}
