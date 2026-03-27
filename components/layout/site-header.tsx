import Link from "next/link";

import { mainNavigation } from "@/data/navigation";

import { PrimaryButton } from "@/components/shared/buttons";
import { ContentContainer } from "@/components/shared/content-container";

import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/88 backdrop-blur-xl">
      <ContentContainer className="flex h-20 items-center justify-between gap-6">
        <Link href="/" className="font-display text-3xl tracking-[-0.07em] text-foreground">
          Embary
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {mainNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground/78 transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <PrimaryButton href="/contact">Start a conversation</PrimaryButton>
          </div>
          <MobileNav items={mainNavigation} />
        </div>
      </ContentContainer>
    </header>
  );
}
