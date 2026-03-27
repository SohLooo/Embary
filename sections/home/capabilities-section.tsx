import { CapabilityCard } from "@/components/cards/capability-card";
import { SecondaryButton } from "@/components/shared/buttons";
import { PageSection } from "@/components/shared/page-section";
import { Reveal } from "@/components/shared/reveal";
import { serviceItems } from "@/data/services";

export function CapabilitiesSection() {
  return (
    <PageSection>
      <div className="space-y-10">
        <Reveal>
          <div className="rounded-[1.6rem] border border-border/90 bg-white/88 p-6 md:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div className="max-w-2xl space-y-3">
                <p className="eyebrow">Capabilities</p>
                <h2 className="headline-lg">What we do</h2>
                <p className="text-base md:text-lg">
                  From strategy and regulatory planning to delivery and support.
                </p>
              </div>
              <div className="md:pt-2">
                <SecondaryButton href="/about">See how we work</SecondaryButton>
              </div>
            </div>
          </div>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {serviceItems.map((item) => (
            <Reveal key={item.title}>
              <CapabilityCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </PageSection>
  );
}
