import { PrimaryButton, SecondaryButton } from "@/components/shared/buttons";
import { PageSection } from "@/components/shared/page-section";
import { Reveal } from "@/components/shared/reveal";

export function ContactCtaSection() {
  return (
    <PageSection className="pt-8">
      <Reveal>
        <div className="rounded-[2rem] border border-border bg-white/92 p-8 shadow-card md:p-12">
          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div className="space-y-4">
              <p className="eyebrow">Contact</p>
              <h2 className="headline-lg max-w-3xl">
                Need a partner that can plan and deliver?
              </h2>
              <p className="max-w-2xl text-base md:text-lg">
                Talk to Embary about your programme, product, or delivery challenge.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:items-end">
              <PrimaryButton href="/contact">Start a conversation</PrimaryButton>
              <SecondaryButton href="/about">How we work</SecondaryButton>
            </div>
          </div>
        </div>
      </Reveal>
    </PageSection>
  );
}
