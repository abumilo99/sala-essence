import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-sala flex min-h-[60vh] flex-col justify-center py-20">
      <p className="eyebrow text-muted">404</p>
      <h1 className="mt-4 max-w-2xl font-display text-4xl leading-tight md:text-6xl">
        This page is not part of the preview.
      </h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
        Phase 1 contains the homepage and the design reference only. Catalogue, product and
        checkout pages arrive in later phases.
      </p>
      <Link
        className="mt-8 inline-flex w-fit items-center gap-2 border-b border-black pb-1 text-xs font-semibold uppercase tracking-[0.16em]"
        href="/"
      >
        Back to the homepage <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
