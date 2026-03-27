import Link from "next/link";

import { Button } from "@/components/ui/button";

export function PrimaryButton({
  href,
  children,
  external
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  return (
    <Button asChild>
      <Link href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
        {children}
      </Link>
    </Button>
  );
}

export function SecondaryButton({
  href,
  children
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Button asChild variant="secondary">
      <Link href={href}>
        {children}
      </Link>
    </Button>
  );
}

export function TextLinkButton({
  href,
  children
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Button asChild variant="ghost" className="h-auto px-0 text-sm">
      <Link href={href}>
        {children}
      </Link>
    </Button>
  );
}
