"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart/cart-provider";
import { ButtonLink } from "@/components/ui/button";
import { navigation, site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/cn";

export function Header() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const orderLink = whatsappLink(
    "Hello SÀLÀ ESSENCE, I would like to ask about your products.",
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-cream">
      <div className="container-sala flex h-[72px] items-center justify-between gap-4 md:h-20">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="grid size-10 place-items-center rounded-sm border border-black/15 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="relative block h-3 w-5" aria-hidden="true">
              <span
                className={cn(
                  "absolute left-0 top-0 h-px w-5 bg-black transition-transform duration-300",
                  open && "translate-y-[5px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-[5px] h-px w-5 bg-black transition-opacity duration-200",
                  open && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-[10px] h-px w-5 bg-black transition-transform duration-300",
                  open && "-translate-y-[5px] -rotate-45",
                )}
              />
            </span>
          </button>

          <Link href="/" className="flex items-center gap-3" aria-label="SÀLÀ ESSENCE home">
            <Image
              src="/brand/sala-logo-black.jpg"
              alt="SÀLÀ ESSENCE"
              width={44}
              height={60}
              priority
              className="h-12 w-auto mix-blend-multiply md:h-14"
            />
            <span className="hidden text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-muted sm:block">
              Beauty &amp; Lifestyle
            </span>
          </Link>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-5 xl:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[0.8125rem] font-medium text-black/75 underline-offset-4 transition-colors hover:text-black hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/cart"
            aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
            className="inline-flex h-10 items-center gap-2 rounded-sm border border-black/15 px-3 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] transition-colors hover:border-black"
          >
            <span aria-hidden="true">Cart</span>
            <span
              aria-hidden="true"
              className={
                count
                  ? "grid min-w-5 place-items-center rounded-full bg-brand px-1.5 py-0.5 text-[0.625rem] text-black"
                  : "grid min-w-5 place-items-center rounded-full bg-black/5 px-1.5 py-0.5 text-[0.625rem] text-black/55"
              }
            >
              {count}
            </span>
          </Link>

          {orderLink ? (
            <div className="hidden sm:block">
              <ButtonLink
                href={orderLink}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
              >
                Order on WhatsApp
              </ButtonLink>
            </div>
          ) : (
            <span className="hidden text-xs text-muted sm:block">WhatsApp line coming soon</span>
          )}
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-line bg-cream px-5 pb-6 pt-4 xl:hidden"
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-line/70 py-3 text-sm font-medium"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        {orderLink ? (
          <ButtonLink
            href={orderLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 w-full"
            onClick={() => setOpen(false)}
          >
            Order on WhatsApp
          </ButtonLink>
        ) : (
          <p className="mt-5 text-xs text-muted">{site.name} WhatsApp line is not published yet.</p>
        )}
      </div>
    </header>
  );
}
