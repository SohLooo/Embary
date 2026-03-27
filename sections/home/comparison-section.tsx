import { ComparisonBlock } from "@/components/shared/comparison-block";
import { SecondaryButton } from "@/components/shared/buttons";
import { PageSection } from "@/components/shared/page-section";
import { Reveal } from "@/components/shared/reveal";
import { comparisonRows } from "@/data/services";

export function ComparisonSection() {
  return (
    <PageSection className="bg-secondary/38">
      <div className="space-y-10">
        <Reveal>
          <div className="rounded-[1.6rem] border border-border/90 bg-white/88 p-6 md:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div className="max-w-2xl space-y-3">
                <p className="eyebrow">Comparison</p>
                <h2 className="headline-lg">How Embary works</h2>
                <p className="text-base md:text-lg">
                  Strategy, build, and continuity in one model.
                </p>
              </div>
              <div className="md:pt-2">
                <SecondaryButton href="/contact">Talk to Embary</SecondaryButton>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal>
          <ComparisonBlock rows={comparisonRows} />
        </Reveal>
      </div>
    </PageSection>
  );
}
