"use client";

import { useId } from "react";
import Link from "next/link";
import { cn } from "cn";

import { LogoArtwork } from "@/components/shared/logo-artwork";
import { ROUTES, SITE_CONFIG } from "@/config/site";

export function LogoMark({ className }: { className?: string }) {
  // The pen stroke's gradient is found by its id, so every mark in the document needs its own. This is a client
  // module because ids made on the server repeat from one page to the next, and the previous page's marks stay in
  // the document, hidden, after a client-side navigation.
  const gradientId = useId();

  return <LogoArtwork gradientId={gradientId} aria-hidden="true" className={cn("size-7", className)} />;
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href={`${ROUTES.home}#top`}
      className={cn(
        "inline-flex items-center gap-2 rounded-lg text-[1.05rem] font-semibold tracking-tight text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
    >
      <LogoMark />
      {SITE_CONFIG.name}
    </Link>
  );
}
