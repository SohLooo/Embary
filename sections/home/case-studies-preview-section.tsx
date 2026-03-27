import { CaseStudyCard } from "@/components/cards/case-study-card";
import { SecondaryButton } from "@/components/shared/buttons";
import { PageSection } from "@/components/shared/page-section";
import { Reveal } from "@/components/shared/reveal";
import { caseStudies } from "@/data/case-studies";

export function CaseStudiesPreviewSection() {
  return (
    <PageSection>
      <div className="space-y-10">
        <Reveal>
          <div className="rounded-[1.6rem] border border-border/90 bg-white/88 p-6 md:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl space-y-3">
                <p className="eyebrow">Case studies</p>
                <h2 className="headline-lg">Case studies</h2>
                <p className="text-base md:text-lg">
                  Selected work from our wider delivery portfolio.
                </p>
              </div>
              <div className="flex items-center md:justify-end">
                <SecondaryButton href="/case-studies">See more</SecondaryButton>
              </div>
            </div>
          </div>
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-2">
          {caseStudies.map((study) => (
            <Reveal key={study.slug}>
              <CaseStudyCard study={study} />
            </Reveal>
          ))}
        </div>
      </div>
    </PageSection>
  );
}
