import { operatingPrinciples } from "@/data/services";

import { Card, CardContent } from "@/components/ui/card";
import { PageSection } from "@/components/shared/page-section";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export function AboutPrinciplesSection() {
  return (
    <PageSection>
      <div className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Operating principles"
            title="The firm is built around continuity, judgement, and execution discipline."
            description="Embary is designed to make complex technology work easier to move, govern, and sustain."
          />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {operatingPrinciples.map((principle) => (
            <Reveal key={principle.title}>
              <Card className="h-full">
                <CardContent className="space-y-3 p-6 md:p-7">
                  <h3 className="text-[1.8rem] font-display tracking-[-0.04em] text-foreground">
                    {principle.title}
                  </h3>
                  <p className="text-sm">{principle.summary}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </PageSection>
  );
}
