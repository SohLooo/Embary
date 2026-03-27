import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

import { caseStudies, getCaseStudy } from "@/data/case-studies";

import { CaseStudyCard } from "@/components/cards/case-study-card";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { PrimaryButton, SecondaryButton } from "@/components/shared/buttons";
import { PageSection } from "@/components/shared/page-section";
import { Reveal } from "@/components/shared/reveal";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export async function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    return {};
  }

  return {
    title: study.title,
    description: study.description
  };
}

export default async function CaseStudyDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    notFound();
  }

  const related = caseStudies.filter((item) => study.relatedSlugs.includes(item.slug));

  return (
    <>
      <PageSection className="pt-10 md:pt-16">
        <div className="space-y-10">
          <Reveal>
            <div className="space-y-6">
              <Breadcrumb
                items={[
                  { label: "Home", href: "/" },
                  { label: "Case Studies", href: "/case-studies" },
                  { label: study.title }
                ]}
              />
              <div className="max-w-4xl space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant={study.status === "Live" ? "default" : "accent"}>{study.status}</Badge>
                  <span className="text-sm uppercase tracking-[0.18em] text-muted-foreground">
                    {study.sector}
                  </span>
                </div>
                <h1 className="headline-lg">{study.title}</h1>
                <p className="max-w-3xl text-base md:text-lg">{study.description}</p>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {study.metadata.map((item) => (
                  <Card key={item.label}>
                    <CardContent className="space-y-2 p-5">
                      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                        {item.label}
                      </p>
                      <p className="text-sm text-foreground">{item.value}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] border border-border bg-white/80 p-4 shadow-card md:p-6">
              <Image
                src={study.heroImage}
                alt={`${study.title} featured case study visual`}
                width={1600}
                height={960}
                className="w-full rounded-[1.6rem] object-cover"
                priority
              />
            </div>
          </Reveal>
        </div>
      </PageSection>

      <PageSection>
        <div className="grid gap-16">
          <Reveal>
            <div className="max-w-3xl space-y-4">
              <p className="eyebrow">Project overview</p>
              <h2 className="text-4xl font-display tracking-[-0.04em] text-foreground md:text-5xl">
                {study.overview}
              </h2>
            </div>
          </Reveal>
          {study.contentSections.map((section, index) => (
            <Reveal key={section.title}>
              <div className="grid gap-6 md:grid-cols-[0.5fr_1fr] md:gap-10">
                <div>
                  <p className="text-[2rem] font-display tracking-[-0.04em] text-foreground md:text-[2.4rem]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-[2rem] font-display tracking-[-0.04em] text-foreground">
                    {section.title}
                  </h3>
                </div>
                <div className="space-y-5">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </PageSection>

      <PageSection className="bg-secondary/38">
        <Reveal>
          <div className="rounded-[2rem] border border-border bg-white/84 p-8 shadow-card md:p-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="space-y-3">
                <p className="eyebrow">Next step</p>
                <h2 className="text-4xl font-display tracking-[-0.04em] text-foreground">
                  {study.status === "Live"
                    ? "Visit the live product or continue through the related work."
                    : "Follow the product story while launch work continues."}
                </h2>
                <p className="max-w-2xl text-base">
                  {study.status === "Live"
                    ? "The live product link is available as soon as it is confirmed for publication. The case study remains the primary source for Embary's role and delivery story."
                    : "Messagebench is still pre-launch, so the case study focuses on direction, structure, and readiness rather than public performance."}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                {study.liveUrl ? (
                  <PrimaryButton href={study.liveUrl} external>
                    Visit live product
                  </PrimaryButton>
                ) : study.status === "Live" ? (
                  <SecondaryButton href="/contact">Request live product details</SecondaryButton>
                ) : null}
                <SecondaryButton href="/contact">Talk to Embary</SecondaryButton>
              </div>
            </div>
          </div>
        </Reveal>
      </PageSection>

      <PageSection>
        <div className="space-y-10">
          <Reveal>
            <div className="max-w-3xl space-y-4">
              <p className="eyebrow">More case studies</p>
              <h2 className="text-4xl font-display tracking-[-0.04em] text-foreground md:text-5xl">
                Related work with the same emphasis on clarity, structure, and execution continuity.
              </h2>
            </div>
          </Reveal>
          <div className="grid gap-6 lg:grid-cols-2">
            {related.map((item) => (
              <Reveal key={item.slug}>
                <CaseStudyCard study={item} />
              </Reveal>
            ))}
          </div>
          <Reveal className="flex justify-center">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground"
            >
              Browse all case studies
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </PageSection>
    </>
  );
}
