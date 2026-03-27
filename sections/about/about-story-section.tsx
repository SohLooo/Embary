import { PageSection } from "@/components/shared/page-section";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export function AboutStorySection() {
  return (
    <PageSection className="pt-10 md:pt-16">
      <div className="space-y-12">
        <Reveal>
          <div className="max-w-4xl space-y-5">
            <p className="eyebrow">About Embary</p>
            <h1 className="headline-xl">
              A technology advisory and delivery partner.
            </h1>
            <p className="max-w-2xl text-base md:text-lg">
              We help enterprises, private institutions, and government teams move from strategy into real product delivery.
            </p>
          </div>
        </Reveal>
        <Reveal>
          <SectionHeading
            title="What Embary does"
            description="We combine strategic advisory, regulatory direction, and software execution in one team."
          />
        </Reveal>
      </div>
    </PageSection>
  );
}
