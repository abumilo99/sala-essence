import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { InstagramIcon, TikTokIcon } from "@/components/ui/social-icons";
import { CollectionTile, ProductCard } from "@/components/home/product-card";
import { loadShopProducts } from "@/lib/catalogue-source";
import { formatWhatsApp, waLinkFor } from "@/lib/site";
import { loadSiteContent } from "@/lib/site-content";
import { normaliseWhatsApp } from "@/lib/site-content-types";
import { publicStorageUrl } from "@/lib/image-url";

export async function Collections() {
  const content = await loadSiteContent();
  const images = content.collectionImages;

  return (
    <section id="collections" className="scroll-mt-24 py-20 md:py-28">
      <div className="container-sala">
        <div data-reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-muted">{content.collections.eyebrow}</p>
            <h2 className="mt-4 max-w-xl font-display text-4xl leading-[1.05] md:text-5xl">
              {content.collections.title}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            {content.collections.body}
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-reveal-group>
          <CollectionTile
            index="01"
            title="Hair Care Solutions"
            copy="Our own line: shampoo, conditioner, leave-in, oil, spray and butter, a routine for all hair types."
            href="/hair-care"
            image={publicStorageUrl(images.hairCare, "site-images")}
            imageAlt={images.hairCareAlt}
            tone="dark"
            label="Own brand"
          />
          <CollectionTile
            index="02"
            title="Perfumes"
            copy="A curated selection sourced from external perfume houses. Original brands and packaging are preserved."
            image={publicStorageUrl(images.perfume, "site-images")}
            imageAlt={images.perfumeAlt}
            href="/perfume"
            imagePosition="50% 58%"
            tone="dark"
            label="Curated resale"
          />
          <CollectionTile
            index="03"
            title="Skincare"
            copy="A curated selection of skincare sourced from external brands, presented with their original manufacturer branding."
            href="/skincare"
            image={publicStorageUrl(images.skincare, "site-images")}
            imageAlt={images.skincareAlt}
            imagePosition="50% 55%"
            tone="sand"
            label="Curated resale"
          />
        </div>
      </div>
    </section>
  );
}

export async function Featured() {
  const [products, content] = await Promise.all([
    loadShopProducts(),
    loadSiteContent(),
  ]);
  const hairCare = products.filter((product) => product.category === "hair-care");

  return (
    <section id="featured" className="scroll-mt-24 border-y border-line bg-white/40 py-20 md:py-28">
      <div className="container-sala">
        <div data-reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-muted">{content.featured.eyebrow}</p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.05] md:text-5xl">
              {content.featured.title}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            {content.featured.body}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5" data-reveal-group>
          {hairCare.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>

        <p className="mt-10 text-sm text-muted">{content.featured.note}</p>
      </div>
    </section>
  );
}

export async function Story() {
  const content = await loadSiteContent();

  return (
    <section id="story" className="scroll-mt-24 py-20 md:py-28">
      <div className="container-sala grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div data-reveal className="relative">
          <div className="absolute -left-3 -top-3 h-full w-full rounded-sm border border-black/10" aria-hidden="true" />
          <div data-parallax className="relative aspect-[4/5] overflow-hidden rounded-sm bg-sand">
            {content.story.image ? (
              <Image
                src={publicStorageUrl(content.story.image, "site-images")}
                alt={content.story.imageAlt}
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
            ) : null}
          </div>
        </div>

        <div data-reveal>
          <p className="eyebrow text-muted">{content.story.eyebrow}</p>
          <h2 className="mt-4 font-display text-4xl leading-[1.05] md:text-5xl">
            {content.story.title}
          </h2>
          <div className="mt-6 space-y-4 text-[0.9375rem] leading-relaxed text-muted">
            {content.story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Highlights() {
  const items = [
    {
      title: "Nationwide delivery",
      copy: "SÀLÀ ESSENCE delivers across Nigeria. Fees and timelines are confirmed before an order is placed.",
    },
    {
      title: "Made for HIM & HER",
      copy: "The hair care range is made for all hair types, a shared routine, not a gendered one.",
    },
    {
      title: "Order on WhatsApp",
      copy: "Choose your products, share your delivery details, and confirm directly with the brand.",
    },
  ];

  return (
    <section className="bg-ink py-16 text-cream md:py-20">
      <div className="container-sala grid gap-10 md:grid-cols-3" data-reveal-group>
        {items.map((item, index) => (
          <div key={item.title} data-reveal className="border-t border-cream/15 pt-5">
            <span className="text-[0.6875rem] font-semibold tracking-[0.18em] text-brand">
              0{index + 1}
            </span>
            <h3 className="mt-3 font-display text-2xl">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-cream/65">{item.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Delivery() {
  const steps = [
    {
      title: "Choose your products",
      copy: "Browse the hair care range and note the items and sizes you want.",
    },
    {
      title: "Share your details",
      copy: "Send your name, phone number, delivery address, city and any delivery notes.",
    },
    {
      title: "We confirm the order",
      copy: "SÀLÀ ESSENCE replies on WhatsApp to confirm availability, delivery cost and payment.",
    },
  ];

  return (
    <section id="delivery" className="scroll-mt-24 py-20 md:py-28">
      <div className="container-sala">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div data-reveal>
            <p className="eyebrow text-muted">Delivery &amp; ordering</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] md:text-5xl">
              Simple to order. Confirmed by a person.
            </h2>
            <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-muted">
              Orders are placed through WhatsApp. Opening WhatsApp does not confirm an order. It
              is confirmed when SÀLÀ ESSENCE replies and agrees the details with you.
            </p>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-muted">
              Delivery fees, timelines and payment details are confirmed on WhatsApp before you
              pay.
            </p>
          </div>

          <ol className="space-y-0" data-reveal-group>
            {steps.map((step, index) => (
              <li key={step.title} data-reveal className="grid grid-cols-[auto_1fr] gap-5 border-t border-line py-6 first:border-t-0 first:pt-0">
                <span className="font-display text-2xl text-muted">0{index + 1}</span>
                <div>
                  <h3 className="text-base font-semibold">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export async function Contact() {
  const content = await loadSiteContent();
  const digits = normaliseWhatsApp(content.contact.whatsapp);
  const orderLink = waLinkFor(
    digits,
    "Hello SÀLÀ ESSENCE, I would like to ask about your products.",
  );
  const whatsappLabel = formatWhatsApp(digits);

  return (
    <section id="contact" className="scroll-mt-24 pb-20 md:pb-28">
      <div className="container-sala">
        <div data-reveal className="rounded-sm bg-brand px-6 py-14 md:px-14 md:py-16">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="eyebrow text-black/55">Contact</p>
              <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.02] md:text-6xl">
                Let&apos;s find the right routine for you.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-black/65">
                Message the brand on WhatsApp for product questions, availability and delivery
                to your location.
              </p>
            </div>

            <div className="lg:justify-self-end">
              {orderLink ? (
                <ButtonLink
                  href={orderLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  Start a WhatsApp chat
                </ButtonLink>
              ) : null}
              <dl className="mt-8 space-y-3 text-sm">
                {whatsappLabel ? (
                  <div className="flex gap-3">
                    <dt className="w-24 shrink-0 text-[0.6875rem] uppercase tracking-[0.14em] text-black/50">WhatsApp</dt>
                    <dd className="font-medium">{whatsappLabel}</dd>
                  </div>
                ) : null}
                {content.contact.email ? (
                  <div className="flex gap-3">
                    <dt className="w-24 shrink-0 text-[0.6875rem] uppercase tracking-[0.14em] text-black/50">Email</dt>
                    <dd><a className="break-all font-medium underline-offset-4 hover:underline" href={`mailto:${content.contact.email}`}>{content.contact.email}</a></dd>
                  </div>
                ) : null}
                <div className="flex gap-3">
                  <dt className="w-24 shrink-0 text-[0.6875rem] uppercase tracking-[0.14em] text-black/50">Based in</dt>
                  <dd className="font-medium">{content.contact.locations.join(" · ")}</dd>
                </div>
              </dl>

              {content.contact.instagram || content.contact.tiktok ? (
                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  {content.contact.instagram ? (
                    <a
                      href={content.contact.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Instagram ${content.contact.instagramLabel}`}
                      className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/70 px-4 py-2 text-xs font-semibold text-black transition-colors hover:border-black hover:bg-black hover:text-cream"
                    >
                      <InstagramIcon className="size-4" />
                      <span>{content.contact.instagramLabel || "Instagram"}</span>
                    </a>
                  ) : null}
                  {content.contact.tiktok ? (
                    <a
                      href={content.contact.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`TikTok ${content.contact.tiktokLabel}`}
                      className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/70 px-4 py-2 text-xs font-semibold text-black transition-colors hover:border-black hover:bg-black hover:text-cream"
                    >
                      <TikTokIcon className="size-4" />
                      <span>{content.contact.tiktokLabel || "TikTok"}</span>
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
