import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PrivacyPolicy } from "@/components/sections/privacy-policy";
import { ROUTES } from "@/config/site";
import { POLICY_DESCRIPTION, POLICY_TITLE } from "@/content/privacy-policy";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: POLICY_TITLE,
  description: POLICY_DESCRIPTION,
  path: ROUTES.privacyPolicy,
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <PrivacyPolicy />
      </main>
      <SiteFooter />
    </>
  );
}
