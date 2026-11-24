import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-sala flex min-h-[60vh] flex-col justify-center py-20">
      <p className="eyebrow text-muted">404</p>
      <h1 className="mt-4 max-w-xl font-display text-4xl leading-[1.05] md:text-5xl">
        This page isn&apos;t part of the collection.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        The link may be old, or the product may not be published yet. Everything we currently
        carry is in the shop.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/shop">Browse the shop</ButtonLink>
        <ButtonLink href="/" variant="outline">
          Back home
        </ButtonLink>
      </div>
      <p className="mt-8 text-xs text-muted">
        Looking for something specific?{" "}
        <Link href="/#contact" className="underline underline-offset-4">
          Message us on WhatsApp
        </Link>
        .
      </p>
    </div>
  );
}
