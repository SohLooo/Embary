import { AboutHowSection } from "@/sections/about/about-how-section";
import { AboutPrinciplesSection } from "@/sections/about/about-principles-section";
import { AboutStorySection } from "@/sections/about/about-story-section";
import { ContactCtaSection } from "@/sections/home/contact-cta-section";

export const metadata = {
  title: "About"
};

export default function AboutPage() {
  return (
    <>
      <AboutStorySection />
      <AboutHowSection />
      <AboutPrinciplesSection />
      <ContactCtaSection />
    </>
  );
}
