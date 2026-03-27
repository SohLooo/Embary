import { PageSection } from "@/components/shared/page-section";
import { Reveal } from "@/components/shared/reveal";

export function ContactIntroSection() {
  return (
    <PageSection className="pt-10 md:pt-16">
      <div className="max-w-4xl space-y-5">
        <Reveal>
          <p className="eyebrow">Contact</p>
        </Reveal>
        <Reveal>
          <h1 className="headline-xl">Let&apos;s talk about your project.</h1>
        </Reveal>
        <Reveal>
          <p className="max-w-2xl text-base md:text-lg">
            Tell us what you are building, where you are stuck, and what support you need next.
          </p>
        </Reveal>
      </div>
    </PageSection>
  );
}
