import { Card, CardContent } from "@/components/ui/card";

export function QuoteCard() {
  return (
    <Card className="overflow-hidden">
      <CardContent className="grid gap-8 p-6 md:grid-cols-[1.15fr_0.85fr] md:p-10">
        <div className="space-y-4">
          <p className="eyebrow">How Embary works</p>
          <h3 className="text-3xl font-display tracking-[-0.04em] text-foreground md:text-4xl">
            We stay with you from planning to launch.
          </h3>
          <p className="max-w-xl text-base">
            Your strategy, product decisions, and delivery work stay connected in one process.
          </p>
        </div>
        <div className="rounded-[1.75rem] bg-primary p-6 text-primary-foreground md:p-8">
          <p className="text-sm uppercase tracking-[0.18em] text-primary-foreground/72">
            Why clients choose us
          </p>
          <div className="mt-5 space-y-4 text-sm leading-7 text-primary-foreground/84">
            <p>Less handoff risk between strategy and engineering.</p>
            <p>Clearer decisions in regulated or complex environments.</p>
            <p>Continuity from discovery to go-live.</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
