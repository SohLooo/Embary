import { MetricCard } from "@/components/shared/metric-card";
import { SecondaryButton } from "@/components/shared/buttons";
import { PageSection } from "@/components/shared/page-section";
import { Reveal } from "@/components/shared/reveal";
import { proofItems } from "@/data/services";

export function ProofSection() {
  return (
    <PageSection>
      <div className="space-y-10">
        <Reveal>
          <div className="rounded-[1.6rem] border border-border/90 bg-white/88 p-6 md:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div className="max-w-2xl space-y-3">
                <p className="eyebrow">Proof</p>
                <h2 className="headline-lg">Why clients trust Embary</h2>
                <p className="text-base md:text-lg">
                  Clear ownership. Better coordination. Steady delivery support.
                </p>
              </div>
              <div className="md:pt-2">
                <SecondaryButton href="/contact">Start a conversation</SecondaryButton>
              </div>
            </div>
          </div>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {proofItems.map((item) => (
            <Reveal key={item.label}>
              <MetricCard {...item} />
            </Reveal>
          ))}
        </div>
      </div>
    </PageSection>
  );
}
