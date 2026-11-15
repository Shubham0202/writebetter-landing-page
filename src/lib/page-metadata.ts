import type { Metadata } from "next";

import { SITE_CONFIG, type Route } from "@/config/site";

type PageMetadataOptions = {
  title: NonNullable<Metadata["title"]>;
  description: string;
  path: Route;
};

/**
 * Next.js replaces `openGraph` and `twitter` as a whole when a page sets them, so a page that only changed its
 * title would lose the rest of its share card. Every page builds the full set here instead.
 */
export function createPageMetadata({ title, description, path }: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE_CONFIG.name,
      title,
      description,
      locale: SITE_CONFIG.locale,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
