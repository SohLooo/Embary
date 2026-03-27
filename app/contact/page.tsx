import { ContactFormBlock } from "@/components/shared/contact-form-block";
import { PageSection } from "@/components/shared/page-section";
import { Reveal } from "@/components/shared/reveal";
import { ContactIntroSection } from "@/sections/contact/contact-intro-section";

export const metadata = {
  title: "Contact"
};

export default function ContactPage() {
  return (
    <>
      <ContactIntroSection />
      <PageSection className="pt-4">
        <Reveal>
          <ContactFormBlock />
        </Reveal>
      </PageSection>
    </>
  );
}
