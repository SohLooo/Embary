import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";

import type { CaseStudy } from "@/types";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  const hasLiveUrl = Boolean(study.liveUrl);

  return (
    <Card className="group overflow-hidden transition-transform duration-300 ease-premium hover:-translate-y-1">
      <CardContent className="space-y-5 p-4 md:p-5">
        <Link href={`/case-studies/${study.slug}`} className="block overflow-hidden rounded-[1.4rem]">
          <Image
            src={study.cardImage}
            alt={`${study.title} case study preview`}
            width={900}
            height={900}
            className="aspect-[1.02/1] w-full rounded-[1.4rem] object-cover transition-transform duration-500 ease-premium group-hover:scale-[1.02]"
          />
        </Link>
        <div className="space-y-4 px-1 pb-2">
          <div className="flex items-center justify-between gap-4">
            <Badge variant={study.status === "Live" ? "default" : "accent"}>{study.status}</Badge>
            <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{study.sector}</span>
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl font-display tracking-[-0.04em] text-foreground">
              {study.title}
            </h3>
            <p className="text-sm">{study.summary}</p>
          </div>
          <div className="flex items-center justify-between gap-4">
            <Link
              href={`/case-studies/${study.slug}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground"
            >
              View case study
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            {hasLiveUrl ? (
              <Link
                href={study.liveUrl ?? "#"}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Visit live site
                <ExternalLink className="h-4 w-4" />
              </Link>
            ) : (
              <span className="text-sm text-muted-foreground">
                {study.status === "Pre-launch" ? "Coming soon" : "Live link to be added"}
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
