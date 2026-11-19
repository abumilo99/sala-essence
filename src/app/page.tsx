import { Collections, Contact, Delivery, Featured, Highlights, Story } from "@/components/home/sections";
import { Hero } from "@/components/home/hero";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Collections />
      <Featured />
      <Highlights />
      <Story />
      <Delivery />
      <Contact />
    </>
  );
}
