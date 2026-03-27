import { cn } from "@/lib/utils";

import { ContentContainer } from "./content-container";

export function PageSection({
  className,
  innerClassName,
  children,
  id
}: {
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className={cn("py-14 md:py-20 lg:py-24", className)}>
      <ContentContainer className={innerClassName}>{children}</ContentContainer>
    </section>
  );
}
