import type { ComparisonRow } from "@/types";

import { Card, CardContent } from "@/components/ui/card";

export function ComparisonBlock({ rows }: { rows: ComparisonRow[] }) {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div className="grid border-b border-border bg-secondary/45 md:grid-cols-4">
          <div className="p-5 text-sm font-medium text-muted-foreground">Comparison</div>
          <div className="p-5 text-sm font-medium text-muted-foreground">Traditional consultants</div>
          <div className="p-5 text-sm font-medium text-muted-foreground">Dev shops</div>
          <div className="bg-primary p-5 text-sm font-medium text-primary-foreground">Embary</div>
        </div>
        {rows.map((row, index) => (
          <div key={row.label} className="grid border-b border-border/80 last:border-b-0 md:grid-cols-4">
            <div className="p-5 text-sm font-medium text-foreground">{row.label}</div>
            <div className="p-5 text-sm">{row.consultant}</div>
            <div className="p-5 text-sm">{row.devShop}</div>
            <div
              className={`p-5 text-sm ${index % 2 === 0 ? "bg-primary/4" : "bg-primary/8"} text-foreground`}
            >
              {row.embary}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
