import { ContactCtaSection } from "@/sections/home/contact-cta-section";
import { CaseStudiesListSection } from "@/sections/case-studies/case-studies-list-section";

export const metadata = {
  title: "Case Studies"
};

export default function CaseStudiesPage() {
  return (
    <>
      <CaseStudiesListSection />
      <ContactCtaSection />
    </>
  );
}
