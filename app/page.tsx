import { CapabilitiesSection } from "@/sections/home/capabilities-section";
import { CaseStudiesPreviewSection } from "@/sections/home/case-studies-preview-section";
import { ComparisonSection } from "@/sections/home/comparison-section";
import { ContactCtaSection } from "@/sections/home/contact-cta-section";
import { DifferentiatorSection } from "@/sections/home/differentiator-section";
import { HeroSection } from "@/sections/home/hero-section";
import { ProofSection } from "@/sections/home/proof-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CapabilitiesSection />
      <DifferentiatorSection />
      <CaseStudiesPreviewSection />
      <ComparisonSection />
      <ProofSection />
      <ContactCtaSection />
    </>
  );
}
