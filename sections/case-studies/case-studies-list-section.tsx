import { CaseStudyCard } from "@/components/cards/case-study-card";
import { caseStudies } from "@/data/case-studies";

import { PageSection } from "@/components/shared/page-section";
import { Reveal } from "@/components/shared/reveal";

export function CaseStudiesListSection() {
  return (
    <PageSection className="pt-10 md:pt-16">
      <div className="space-y-12">
        <Reveal>
          <div className="max-w-4xl space-y-5">
            <p className="eyebrow">Case studies</p>
            <h1 className="headline-xl">
              Case studies
            </h1>
            <p className="max-w-2xl text-base md:text-lg">
              A quick look at two products we are helping shape and deliver.
            </p>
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
