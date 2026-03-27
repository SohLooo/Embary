import type { ServiceItem } from "@/types";

import { Card, CardContent } from "@/components/ui/card";

export function CapabilityCard({ item }: { item: ServiceItem }) {
  return (
    <Card className="h-full">
      <CardContent className="space-y-5 p-6 md:p-7">
        <div className="space-y-2">
          <h3 className="text-[1.7rem] font-display tracking-[-0.04em] text-foreground">
            {item.title}
          </h3>
          <p className="text-base text-foreground/78">{item.summary}</p>
        </div>
        <p className="text-sm">{item.detail}</p>
      </CardContent>
    </Card>
  );
}
