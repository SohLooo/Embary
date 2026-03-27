import Link from "next/link";

import { footerNavigation } from "@/data/navigation";

import { ContentContainer } from "@/components/shared/content-container";
import { Separator } from "@/components/ui/separator";

export function SiteFooter() {
  return (
    <footer className="pb-10 pt-16 md:pb-14">
      <ContentContainer>
        <div className="rounded-[2rem] border border-border bg-white/78 px-6 py-8 shadow-card md:px-10 md:py-10">
          <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
            <div className="space-y-4">
              <Link href="/" className="font-display text-3xl tracking-[-0.07em] text-foreground">
                Embary
              </Link>
              <p className="max-w-md text-sm">
                Embary helps enterprises, private institutions, and government teams move from strategic direction and regulatory clarity into product execution, launch, and long-term scale.
              </p>
            </div>
            <div className="space-y-4">
              <p className="text-sm font-medium text-foreground">Navigation</p>
              <div className="grid gap-3">
                {footerNavigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-sm font-medium text-foreground">Contact</p>
              <div className="grid gap-3 text-sm text-muted-foreground">
                <a href="mailto:hello@embary.com" className="transition-colors hover:text-foreground">
                  hello@embary.com
                </a>
                <p>Lagos, Nigeria</p>
                <p>Advisory, product delivery, and launch support</p>
              </div>
            </div>
          </div>
          <Separator className="my-8" />
          <div className="flex flex-col gap-3 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
            <p>&copy; {new Date().getFullYear()} Embary. All rights reserved.</p>
            <p>Built for high-trust digital transformation work.</p>
          </div>
        </div>
      </ContentContainer>
    </footer>
  );
}
