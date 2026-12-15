import Image from "next/image";
import Link from "next/link";
import { InstagramIcon, TikTokIcon } from "@/components/ui/social-icons";
import { formatWhatsApp, waLinkFor } from "@/lib/site";
import { loadSiteContent } from "@/lib/site-content";
import { normaliseWhatsApp } from "@/lib/site-content-types";

export async function Footer() {
  const content = await loadSiteContent();
  const digits = normaliseWhatsApp(content.contact.whatsapp);
  const orderLink = waLinkFor(
    digits,
    "Hello SÀLÀ ESSENCE, I would like to ask about your products.",
  );
  const whatsappLabel = formatWhatsApp(digits);

  return (
    <footer className="bg-ink text-cream">
      <div className="container-sala grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div>
          <div className="relative inline-block bg-brand p-3">
            <Image
              src="/brand/sala-logo-black.jpg"
              alt="SÀLÀ ESSENCE"
              width={72}
              height={98}
              className="h-24 w-auto mix-blend-multiply"
            />
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/65">
            Our own hair care, plus curated perfume and skincare, delivered across Nigeria.
          </p>
          <p className="mt-6 text-[0.6875rem] uppercase tracking-[0.2em] text-brand">
            Beauty &amp; Lifestyle
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="eyebrow text-brand">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm text-cream/75">
            <li><Link className="hover:text-brand" href="/shop">Shop all</Link></li>
            <li><Link className="hover:text-brand" href="/hair-care">Hair care</Link></li>
            <li><Link className="hover:text-brand" href="/perfume">Perfume</Link></li>
            <li><Link className="hover:text-brand" href="/skincare">Skincare</Link></li>
            <li><Link className="hover:text-brand" href="/feedback">Buyer feedback</Link></li>
            <li><Link className="hover:text-brand" href="/#story">Our story</Link></li>
            <li><Link className="hover:text-brand" href="/#delivery">Delivery &amp; ordering</Link></li>
            <li><Link className="hover:text-brand" href="/#contact">Contact</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow text-brand">Contact</h2>
          <ul className="mt-5 space-y-3 text-sm text-cream/75">
            {orderLink ? (
              <li>
                <a
                  className="hover:text-brand"
                  href={orderLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp {whatsappLabel}
                </a>
              </li>
            ) : (
              <li className="text-cream/65">WhatsApp line to be published</li>
            )}
            {content.contact.email ? (
              <li>
                <a className="break-all hover:text-brand" href={`mailto:${content.contact.email}`}>
                  {content.contact.email}
                </a>
              </li>
            ) : null}
            {content.contact.instagram ? (
              <li>
                <a
                  className="inline-flex items-center gap-2 hover:text-brand"
                  href={content.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <InstagramIcon className="size-3.5" />
                  {content.contact.instagramLabel || "Instagram"}
                </a>
              </li>
            ) : null}
            {content.contact.tiktok ? (
              <li>
                <a
                  className="inline-flex items-center gap-2 hover:text-brand"
                  href={content.contact.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <TikTokIcon className="size-3.5" />
                  {content.contact.tiktokLabel || "TikTok"}
                </a>
              </li>
            ) : null}
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-cream/70">
            {content.contact.locations.join(" · ")}
          </p>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-sala flex flex-col gap-2 py-6 text-[0.6875rem] uppercase tracking-[0.16em] text-cream/70 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-6">
          <p>© {new Date().getFullYear()} SÀLÀ ESSENCE. All rights reserved.</p>
          <p className="normal-case tracking-normal">
            Design by{" "}
            <a
              href="https://www.abumilo.name.ng/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-brand"
            >
              abumilo
            </a>
          </p>
          <p>Ilorin · Lagos · Nationwide delivery</p>
        </div>
      </div>
    </footer>
  );
}
