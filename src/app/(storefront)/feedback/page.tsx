import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RevealObserver } from "@/components/motion/reveal-observer";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { buyerFeedback } from "@/lib/feedback";
import { waLinkFor } from "@/lib/site";
import { loadSiteContent } from "@/lib/site-content";
import { normaliseWhatsApp } from "@/lib/site-content-types";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Buyer Feedback | Hair Care Customers in Nigeria",
  description:
    "Real WhatsApp feedback from SÀLÀ ESSENCE hair care customers. Chat headers, phone numbers and profile photos are removed. Order on WhatsApp for delivery across Nigeria, including Ilorin and Lagos.",
  keywords: [
    "SÀLÀ ESSENCE reviews",
    "Sala Essence feedback",
    "Sala Essence hair care reviews",
    "hair care reviews Nigeria",
    "hair growth feedback Nigeria",
    "hair products Ilorin reviews",
    "hair products Lagos reviews",
  ],
  alternates: { canonical: "/feedback" },
  openGraph: {
    title: "Buyer Feedback | SÀLÀ ESSENCE",
    description:
      "Messages from SÀLÀ ESSENCE hair care customers, published with chat headers, phone numbers and profile photos removed.",
    url: "/feedback",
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
    title: "Buyer Feedback | SÀLÀ ESSENCE",
    description:
      "Messages from SÀLÀ ESSENCE hair care customers, published with personal details removed.",
    images: ["/brand/sala-logo-yellow.jpg"],
  },
};

export default async function FeedbackPage() {
  const content = await loadSiteContent();
  const feedbackLink = waLinkFor(
    normaliseWhatsApp(content.contact.whatsapp),
    "Hello SÀLÀ ESSENCE, I would like to share feedback about my order.",
  );

  return (
    <>
      <RevealObserver />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Buyer feedback", path: "/feedback" },
        ])}
      />

      <div className="pb-20 md:pb-28">
        <section className="border-b border-line bg-white/40 py-14 md:py-20">
          <div className="container-sala">
            <nav
              aria-label="Breadcrumb"
              className="text-[0.6875rem] uppercase tracking-[0.16em] text-muted"
            >
              <Link href="/" className="underline-offset-4 hover:text-black hover:underline">
                Home
              </Link>
              <span aria-hidden="true"> / </span>
              <span className="text-black">Buyer feedback</span>
            </nav>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.75fr] lg:items-end">
              <div>
                <p className="eyebrow text-muted">Buyer feedback</p>
                <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.02] md:text-6xl">
                  In their own words
                </h1>
              </div>
              <div>
                <p className="max-w-md text-sm leading-relaxed text-muted">
                  These are messages customers sent to SÀLÀ ESSENCE after using the hair care
                  range. They are published with the owner&apos;s approval and shown as they were
                  written.
                </p>
                <p className="mt-4 max-w-md border-l-2 border-brand pl-4 text-xs leading-relaxed text-muted">
                  Every screenshot is cropped to remove the chat header, phone number and profile
                  photo. A first name appears only where one was visible in the chat.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="container-sala pt-14 md:pt-20">
          <div className="columns-1 gap-8 md:columns-2 md:gap-12 [&>figure]:mb-8 md:[&>figure]:mb-12">
            {buyerFeedback.map((item, index) => (
              <figure
                key={item.image}
                className="break-inside-avoid overflow-hidden rounded-sm border border-line bg-cream"
              >
                <div className="p-3">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="h-auto w-full rounded-sm"
                    loading={index < 3 ? "eager" : "lazy"}
                  />
                </div>
                <figcaption className="border-t border-line p-5">
                  <p className="font-display text-xl leading-none">{item.name}</p>
                  {item.nameNote ? (
                    <p className="mt-1 text-[0.625rem] uppercase tracking-[0.16em] text-muted">
                      {item.nameNote}
                    </p>
                  ) : null}
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="mt-8 max-w-2xl text-xs leading-relaxed text-muted">
            The short quote under each card is an excerpt; the full message is in the screenshot.
            Feedback describes one customer&apos;s experience. It is not a medical claim, a
            guarantee or a promise that everyone will see the same result. Directions and
            ingredients are printed on each pack, so read the label before use.
          </p>
        </section>

        <section className="container-sala mt-16 border-t border-line pt-12 md:mt-20">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div data-reveal>
              <p className="eyebrow text-muted">Share yours</p>
              <h2 className="mt-3 font-display text-3xl leading-tight md:text-4xl">
                Bought from SÀLÀ ESSENCE?
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                Send a message about what you used and how it went. Feedback is published only
                with the owner&apos;s approval, and personal details are removed first.
              </p>
              {feedbackLink ? (
                <div className="mt-6">
                  <ButtonLink href={feedbackLink} target="_blank" rel="noopener noreferrer">
                    Send feedback on WhatsApp
                  </ButtonLink>
                </div>
              ) : (
                <div className="mt-6">
                  <ButtonLink
                    href={content.contact.instagram || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Message on Instagram
                  </ButtonLink>
                </div>
              )}
            </div>

            <div data-reveal>
              <p className="eyebrow text-muted">How feedback is published</p>
              <ul className="mt-4 divide-y divide-line border-y border-line text-sm leading-relaxed text-muted">
                <li className="py-4">
                  The owner approves each message before it appears on this page.
                </li>
                <li className="py-4">
                  Chat headers, phone numbers and profile photos are cropped out of every image.
                </li>
                <li className="py-4">
                  A first name is shown only where it was visible in the chat. Otherwise the card
                  says SÀLÀ customer.
                </li>
                <li className="py-4">
                  The wording is not edited. Only the surrounding chat is removed.
                </li>
                <li className="py-4">
                  No feedback is marked as a verified purchase unless it can be matched to an
                  order.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="container-sala mt-16 border-t border-line pt-10 md:mt-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-relaxed text-muted">
              Ready to try the range? Start with hair care, or browse every product SÀLÀ ESSENCE
              makes and resells.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/hair-care"
                className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] underline underline-offset-4"
              >
                Shop hair care
              </Link>
              <Link
                href="/shop"
                className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] underline underline-offset-4"
              >
                Shop all
              </Link>
            </div>
          </div>
          <p className="mt-8 text-xs text-muted">
            SÀLÀ ESSENCE · {content.contact.locations.join(" · ")}
          </p>
        </section>
      </div>
    </>
  );
}
