import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { whatsappLink } from "@/lib/site";

export function Hero() {
  const enquiry = whatsappLink(
    "Hello SÀLÀ ESSENCE, I would like to ask about your hair care range.",
  );

  return (
    <section id="top" className="relative overflow-hidden bg-ink text-cream">
      <div className="container-sala grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <p className="flex items-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.24em] text-brand">
            <span className="h-px w-10 bg-brand" aria-hidden="true" />
            Beauty &amp; Lifestyle · Nationwide delivery
          </p>

          <h1 className="mt-6 max-w-2xl font-display text-[2.75rem] leading-[1.02] tracking-[-0.01em] sm:text-6xl lg:text-[4.5rem]">
            Hair care, perfume and skincare —{" "}
            <em className="text-brand">made for everyday elegance.</em>
          </h1>

          <p className="mt-6 max-w-lg text-[0.9375rem] leading-relaxed text-cream/70">
            SÀLÀ ESSENCE makes its own hair care line and curates perfume and skincare from
            external brands. Start with our hair care — made for HIM &amp; HER and for all hair
            types — and order in a few simple steps on WhatsApp.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#featured" variant="light">
              Explore hair care
            </ButtonLink>
            {enquiry ? (
              <ButtonLink
                href={enquiry}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                className="border-cream/30 text-cream hover:border-cream hover:bg-cream hover:text-black"
              >
                Talk to us on WhatsApp
              </ButtonLink>
            ) : null}
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-cream/15 pt-6 text-[0.6875rem] uppercase tracking-[0.14em] text-cream/55">
            <div>
              <dt className="text-brand">Delivery</dt>
              <dd className="mt-1 leading-relaxed">Nationwide</dd>
            </div>
            <div>
              <dt className="text-brand">Made for</dt>
              <dd className="mt-1 leading-relaxed">HIM &amp; HER</dd>
            </div>
            <div>
              <dt className="text-brand">Hair types</dt>
              <dd className="mt-1 leading-relaxed">All</dd>
            </div>
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem]">
          <div className="absolute -inset-3 rounded-sm border border-cream/15" aria-hidden="true" />
          <div className="relative aspect-square overflow-hidden rounded-sm bg-brand">
            <Image
              src="/brand/sala-logo-yellow.jpg"
              alt="SÀLÀ ESSENCE logo on brand yellow"
              fill
              priority
              sizes="(min-width: 1024px) 34rem, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-5 right-5 flex items-center justify-between gap-4 rounded-sm bg-cream px-5 py-4 text-black shadow-panel sm:left-8 sm:right-8">
            <p className="font-display text-lg leading-none">Hair care · Perfume · Skincare</p>
            <span className="eyebrow text-muted">SÀLÀ</span>
          </div>
        </div>
      </div>
    </section>
  );
}
