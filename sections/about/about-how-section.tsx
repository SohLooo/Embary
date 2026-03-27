import { Card, CardContent } from "@/components/ui/card";
import { PageSection } from "@/components/shared/page-section";
import { Reveal } from "@/components/shared/reveal";

const blocks = [
  {
    title: "Clarify the operating environment",
    summary:
      "We start by understanding the decision context, stakeholder environment, constraints, and business outcomes that should shape the work."
  },
  {
    title: "Translate clarity into delivery",
    summary:
      "Embary turns direction into product thinking, execution priorities, and a more coherent delivery path across teams."
  },
  {
    title: "Stay engaged through launch and scale",
    summary:
      "The value of continuity appears later, when implementation pressure rises and the original strategic intent needs to remain intact."
  }
];

export function AboutHowSection() {
  return (
    <PageSection className="bg-secondary/38">
      <div className="grid gap-5 md:grid-cols-3">
        {blocks.map((block) => (
          <Reveal key={block.title}>
            <Card className="h-full">
              <CardContent className="space-y-4 p-6 md:p-7">
                <h2 className="text-[1.9rem] font-display tracking-[-0.04em] text-foreground">
                  {block.title}
                </h2>
                <p className="text-sm">{block.summary}</p>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </PageSection>
  );
}
