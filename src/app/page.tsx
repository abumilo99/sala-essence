import type { Metadata } from "next";
import { Collections, Contact, Delivery, Featured, Highlights, Story } from "@/components/home/sections";
import { Curated } from "@/components/home/curated";
import { FeedbackTeaser } from "@/components/home/feedback-teaser";
import { Hero } from "@/components/home/hero";
import { RevealObserver } from "@/components/motion/reveal-observer";
import { SiteMotion } from "@/components/motion/site-motion";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <RevealObserver />
      <SiteMotion />
      <Hero />
      <Collections />
      <Featured />
      <Curated />
      <Highlights />
      <FeedbackTeaser />
      <Story />
      <Delivery />
      <Contact />
    </>
  );
}
