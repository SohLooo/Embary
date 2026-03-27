import { QuoteCard } from "@/components/shared/quote-card";
import { PageSection } from "@/components/shared/page-section";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export function DifferentiatorSection() {
  return (
    <PageSection className="bg-secondary/38">
      <div className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Why Embary"
            title="Built for strategy and execution"
            description="We do not stop at slides, and we do not build without context. Embary stays involved from planning to launch."
            align="center"
          />
        </Reveal>
        <Reveal>
          <QuoteCard />
        </Reveal>
      </div>
    </PageSection>
  );
}
