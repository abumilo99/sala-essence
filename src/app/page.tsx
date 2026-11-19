import { Collections, Contact, Delivery, Featured, Highlights, Story } from "@/components/home/sections";
import { Curated } from "@/components/home/curated";
import { Hero } from "@/components/home/hero";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Collections />
      <Featured />
      <Curated />
      <Highlights />
      <Story />
      <Delivery />
      <Contact />
    </>
  );
}
