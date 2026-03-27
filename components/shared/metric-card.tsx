import { Card, CardContent } from "@/components/ui/card";

export function MetricCard({
  value,
  label,
  note
}: {
  value: string;
  label: string;
  note: string;
}) {
  return (
    <Card className="h-full">
      <CardContent className="space-y-4 p-6 md:p-7">
        <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
        <div className="space-y-2">
          <p className="text-2xl font-display tracking-[-0.03em] text-foreground md:text-3xl">
            {value}
          </p>
          <p className="text-sm">{note}</p>
        </div>
      </CardContent>
    </Card>
  );
}
