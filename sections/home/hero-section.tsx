import Image from "next/image";

import { PrimaryButton, SecondaryButton } from "@/components/shared/buttons";
import { PageSection } from "@/components/shared/page-section";
import { Reveal } from "@/components/shared/reveal";

export function HeroSection() {
  return (
    <PageSection className="pb-10 pt-10 md:pt-16 lg:pt-20">
      <div className="space-y-12">
        <Reveal>
          <div className="mx-auto max-w-4xl text-center">
            <p className="eyebrow">Technology advisory and delivery</p>
            <h1 className="headline-xl mt-5">
              Strategy, compliance,
              <br className="hidden sm:block" /> and product delivery.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg">
              Embary helps enterprises, private institutions, and public teams plan, build, and launch products with confidence.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <PrimaryButton href="/contact">Talk to Embary</PrimaryButton>
              <SecondaryButton href="/case-studies">View case studies</SecondaryButton>
            </div>
          </div>
        </Reveal>
        <Reveal>
          <div className="rounded-[2.25rem] border border-border bg-white/74 p-4 shadow-card sm:p-6">
            <Image
              src="/images/home/hero-orbit.svg"
              alt="Abstract visual representing connected strategy, regulation, and delivery"
              width={1200}
              height={520}
              className="w-full rounded-[1.8rem] object-cover"
              priority
            />
          </div>
        </Reveal>
      </div>
    </PageSection>
  );
}
