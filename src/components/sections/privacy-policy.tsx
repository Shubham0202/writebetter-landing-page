import type { ComponentType } from "react";
import { ArrowUpRight } from "lucide-react";

import { DataFlowCards, PermissionItems } from "@/components/sections/privacy-details";
import { SITE_CONFIG } from "@/config/site";
import {
  ONLINE_SERVICES,
  POLICY_DESCRIPTION,
  POLICY_LAST_UPDATED,
  POLICY_SECTIONS,
  POLICY_SUMMARY,
  POLICY_TITLE,
  type PolicyDetail,
  type PolicyLink,
  type PolicySection,
} from "@/content/privacy-policy";

const LAST_UPDATED_LABEL = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(
  new Date(POLICY_LAST_UPDATED),
);

function PolicyTextLink({ label, href }: PolicyLink) {
  return (
    <a
      href={href}
      className="inline-flex w-fit items-center gap-1 rounded-md text-sm font-semibold text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      {label}
      <ArrowUpRight aria-hidden="true" className="size-4" />
    </a>
  );
}

function OnlineServiceList() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {ONLINE_SERVICES.map((service) => (
        <li key={service.name} className="flex flex-col gap-1.5 rounded-2xl border border-border bg-card p-5">
          <span className="font-semibold">{service.name}</span>
          <span className="text-sm text-muted-foreground">{service.role}</span>
          <PolicyTextLink label={service.policyLabel} href={service.policyUrl} />
        </li>
      ))}
    </ul>
  );
}

const POLICY_DETAIL: Record<PolicyDetail, ComponentType> = {
  dataFlows: DataFlowCards,
  onlineServices: OnlineServiceList,
  permissions: PermissionItems,
};

function PolicySectionBlock({ section }: { section: PolicySection }) {
  const titleId = `${section.id}-title`;
  const Detail = section.detail ? POLICY_DETAIL[section.detail] : null;

  return (
    <section id={section.id} aria-labelledby={titleId} className="flex flex-col gap-4 leading-relaxed">
      <h2 id={titleId} className="text-2xl leading-tight font-semibold tracking-tight">
        {section.title}
      </h2>
      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {section.items && (
        <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-primary/60">
          {section.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {Detail && <Detail />}
      {section.notes?.map((note) => (
        <p key={note}>{note}</p>
      ))}
      {section.links && (
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {section.links.map((link) => (
            <PolicyTextLink key={link.href} label={link.label} href={link.href} />
          ))}
        </div>
      )}
    </section>
  );
}

export function PrivacyPolicy() {
  return (
    <article className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold text-primary">{SITE_CONFIG.name} for Chrome</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{POLICY_TITLE}</h1>
        <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">{POLICY_DESCRIPTION}</p>
        <p className="mt-4 text-sm text-muted-foreground">
          Last updated <time dateTime={POLICY_LAST_UPDATED}>{LAST_UPDATED_LABEL}</time>
        </p>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_14rem]">
        <nav aria-labelledby="policy-contents-title" className="hidden lg:order-last lg:block">
          <div className="sticky top-24">
            <h2 id="policy-contents-title" className="text-sm font-semibold">
              On this page
            </h2>
            <ol className="mt-4 flex flex-col gap-2.5 border-l border-border pl-4">
              {POLICY_SECTIONS.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="rounded text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="flex max-w-3xl flex-col gap-12">
          <section
            aria-labelledby="policy-summary-title"
            className="rounded-2xl border border-primary/20 bg-secondary/60 p-6"
          >
            <h2 id="policy-summary-title" className="font-semibold">
              The short version
            </h2>
            <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed marker:text-primary/60">
              {POLICY_SUMMARY.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>

          {POLICY_SECTIONS.map((section) => (
            <PolicySectionBlock key={section.id} section={section} />
          ))}
        </div>
      </div>
    </article>
  );
}
