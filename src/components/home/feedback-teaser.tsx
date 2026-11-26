import Image from "next/image";
import Link from "next/link";
import { buyerFeedback } from "@/lib/feedback";

export function FeedbackTeaser() {
  const feedbackTeaser = buyerFeedback.find((item) =>
    item.image.endsWith("feedback-06.jpg"),
  );
  if (!feedbackTeaser) return null;

  return (
    <section className="border-y border-line bg-white/40 py-20 md:py-28">
      <div className="container-sala grid gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-center lg:gap-20">
        <div data-reveal>
          <p className="eyebrow text-muted">Buyer feedback</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.05] md:text-5xl">
            In their own words
          </h2>
          <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-muted">
            Real messages from customers about the hair care range. Chat headers, phone numbers
            and profile photos are removed before anything is published.
          </p>
          <blockquote className="mt-7 max-w-lg border-l-2 border-brand pl-5 font-display text-2xl italic leading-snug">
            &ldquo;{feedbackTeaser.quote}&rdquo;
          </blockquote>
          <p className="mt-3 pl-5 text-[0.6875rem] uppercase tracking-[0.16em] text-muted">
            {feedbackTeaser.name}
          </p>
          <Link
            href="/feedback"
            className="mt-7 inline-block text-[0.6875rem] font-semibold uppercase tracking-[0.16em] underline underline-offset-4"
          >
            Read all buyer feedback
          </Link>
        </div>

        <figure data-reveal className="justify-self-center lg:justify-self-end">
          <Image
            src={feedbackTeaser.image}
            alt={feedbackTeaser.alt}
            width={feedbackTeaser.width}
            height={feedbackTeaser.height}
            sizes="(min-width: 1024px) 32vw, (min-width: 640px) 60vw, 90vw"
            className="h-auto w-full max-w-sm rounded-sm border border-line"
          />
          <figcaption className="mt-3 max-w-sm text-xs leading-relaxed text-muted">
            A customer message, cropped to remove personal details.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
