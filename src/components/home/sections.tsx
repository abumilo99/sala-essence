import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { CollectionTile, ProductCard, type ProductCardData } from "@/components/home/product-card";
import { formatWhatsApp, site, whatsappLink } from "@/lib/site";

const products: ProductCardData[] = [
  {
    name: "Hair Shampoo",
    size: "250 ml",
    note: "Cleanse · Nourish · Care",
    image: "/products/original/hair-care/IMG-20261119-WA0005.jpg",
    imageAlt: "SÀLÀ ESSENCE Hair Shampoo, 250 ml bottle",
    position: "50% 35%",
  },
  {
    name: "Leave-In Conditioner",
    size: "250 ml",
    note: "Detangle · Protect · Moisturize",
    image: "/products/original/hair-care/IMG-20261119-WA0012.jpg",
    imageAlt: "SÀLÀ ESSENCE Leave-In Conditioner, 250 ml bottle",
    position: "50% 35%",
  },
  {
    name: "Hair Growth Spray",
    size: "250 ml",
    note: "Moisturize · Refresh · Nourish",
    image: "/products/original/hair-care/IMG-20261119-WA0011.jpg",
    imageAlt: "SÀLÀ ESSENCE Hair Growth Spray, 250 ml bottle",
    position: "50% 35%",
  },
  {
    name: "Hair Growth Oil",
    size: "50 ml",
    note: "Nourish · Straighten · Promote growth",
    image: "/products/original/hair-care/IMG-20261119-WA0015.jpg",
    imageAlt: "SÀLÀ ESSENCE Hair Growth Oil, 50 ml dropper bottle",
    position: "50% 30%",
  },
];

export function Collections() {
  return (
    <section id="collections" className="scroll-mt-24 py-20 md:py-28">
      <div className="container-sala">
        <div data-reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-muted">Collections</p>
            <h2 className="mt-4 max-w-xl font-display text-4xl leading-[1.05] md:text-5xl">
              Shop by collection
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Our own hair care line sits alongside a curated selection of perfumes and skincare
            from external brands. Each collection is presented for what it is.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-reveal-group>
          <CollectionTile
            index="01"
            title="Hair Care Solutions"
            copy="Our own line: shampoo, conditioner, leave-in, oil, spray and butter — a routine for all hair types."
            href="#featured"
            image="/products/original/hair-care/IMG-20261119-WA0003.jpg"
            imageAlt="The SÀLÀ ESSENCE hair care range arranged together"
            tone="dark"
            label="Own brand"
          />
          <CollectionTile
            index="02"
            title="Perfumes"
            copy="A curated selection sourced from external perfume houses. Original brands and packaging are preserved."
            image="/products/original/perfume/IMG-20261119-WA0057.jpg"
            imageAlt="A Lattafa Fakhar perfume bottle and its gold box"
            imagePosition="50% 58%"
            tone="dark"
            label="Curated resale"
          />
          <CollectionTile
            index="03"
            title="Skincare"
            copy="A curated selection of skincare sourced from external brands, presented with their original manufacturer branding."
            tone="sand"
            label="Curated resale"
          />
        </div>
      </div>
    </section>
  );
}

export function Featured() {
  return (
    <section id="featured" className="scroll-mt-24 border-y border-line bg-white/40 py-20 md:py-28">
      <div className="container-sala">
        <div data-reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-muted">Our own line · Hair care</p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.05] md:text-5xl">
              Everyday care, from cleanse to finish
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Made by SÀLÀ ESSENCE for HIM &amp; HER and for all hair types. Perfume and skincare
            are curated from external brands and labelled separately.
          </p>
        </div>

        <div className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>

        <p className="mt-10 text-sm text-muted">
          Full product pages, sizes, variants and pricing arrive in the catalogue phase.
        </p>
      </div>
    </section>
  );
}

export function Story() {
  return (
    <section id="story" className="scroll-mt-24 py-20 md:py-28">
      <div className="container-sala grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div data-reveal className="relative">
          <div className="absolute -left-3 -top-3 h-full w-full rounded-sm border border-black/10" aria-hidden="true" />
          <div data-parallax className="relative aspect-[4/5] overflow-hidden rounded-sm bg-sand">
            <Image
              src="/products/original/hair-care/IMG-20261119-WA0002.jpg"
              alt="SÀLÀ ESSENCE hair care products"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>

        <div data-reveal>
          <p className="eyebrow text-muted">Our story</p>
          <h2 className="mt-4 font-display text-4xl leading-[1.05] md:text-5xl">
            A beauty house built around everyday care
          </h2>
          <div className="mt-6 space-y-4 text-[0.9375rem] leading-relaxed text-muted">
            <p>
              SÀLÀ ESSENCE is a beauty and lifestyle brand. Our own line is hair care — made for
              HIM &amp; HER and for all hair types, with a routine that moves from cleansing to
              conditioning to daily care. We also curate perfumes and skincare from external
              brands, and present those products with their original branding.
            </p>
            <p>
              We serve customers across Nigeria with nationwide delivery, and take orders
              directly on WhatsApp so that every order is confirmed by a real person.
            </p>
          </div>
          <p className="mt-6 border-l-2 border-brand pl-4 text-xs leading-relaxed text-muted">
            Draft copy — the owner&apos;s approved brand story replaces this text before launch.
          </p>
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
      copy: "The hair care range is made for all hair types — a shared routine, not a gendered one.",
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
              Orders are placed through WhatsApp. Opening WhatsApp does not confirm an order —
              it is confirmed when SÀLÀ ESSENCE replies and agrees the details with you.
            </p>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-muted">
              Delivery fees, timelines and payment details are pending owner approval and will be
              published before launch.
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

export function Contact() {
  const orderLink = whatsappLink(
    "Hello SÀLÀ ESSENCE, I would like to ask about your products.",
  );
  const whatsappLabel = formatWhatsApp(site.whatsappDigits);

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
                {site.contactEmail ? (
                  <div className="flex gap-3">
                    <dt className="w-24 shrink-0 text-[0.6875rem] uppercase tracking-[0.14em] text-black/50">Email</dt>
                    <dd><a className="break-all font-medium underline-offset-4 hover:underline" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a></dd>
                  </div>
                ) : null}
                <div className="flex gap-3">
                  <dt className="w-24 shrink-0 text-[0.6875rem] uppercase tracking-[0.14em] text-black/50">Instagram</dt>
                  <dd><a className="font-medium underline-offset-4 hover:underline" href={site.instagramUrl} target="_blank" rel="noopener noreferrer">@sala_essence_</a></dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-24 shrink-0 text-[0.6875rem] uppercase tracking-[0.14em] text-black/50">Based in</dt>
                  <dd className="font-medium">{site.locations.join(" · ")}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
