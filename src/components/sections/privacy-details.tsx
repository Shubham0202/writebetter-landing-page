import { cn } from "cn";

import { Reveal } from "@/components/shared/reveal";
import { DATA_FLOWS, DATA_FLOWS_INTRO, PERMISSIONS } from "@/content/privacy";

const DATA_FLOW_FIELDS = [
  { key: "trigger", label: "When" },
  { key: "destination", label: "Where it goes" },
  { key: "dataSent", label: "What is sent" },
] as const;

type ListProps = {
  className?: string;
};

export function DataFlowCards({ className }: ListProps) {
  return (
    <ol className={cn("grid gap-4", className)}>
      {DATA_FLOWS.map((flow, index) => (
        <Reveal as="li" key={flow.trigger} delay={index * 0.06} className="rounded-2xl border border-border bg-background p-5">
          <span className="flex size-7 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
            {index + 1}
          </span>
          <dl className="mt-4 flex flex-col gap-3 text-sm">
            {DATA_FLOW_FIELDS.map((field) => (
              <div key={field.key}>
                <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  {field.label}
                </dt>
                <dd className="mt-1 leading-relaxed">{flow[field.key]}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      ))}
    </ol>
  );
}

export function DataFlowList() {
  return (
    <div>
      <h3 className="text-xl font-semibold">When your text leaves your computer</h3>
      <p className="mt-2 text-sm text-muted-foreground">{DATA_FLOWS_INTRO}</p>
      <DataFlowCards className="mt-6 lg:grid-cols-3" />
    </div>
  );
}

export function PermissionItems({ className }: ListProps) {
  return (
    <ul className={cn("grid gap-x-8 gap-y-4 sm:grid-cols-2", className)}>
      {PERMISSIONS.map((permission) => (
        <li key={permission.name} className="flex flex-col gap-1.5 border-l-2 border-primary/30 pl-4">
          <code className="w-fit rounded-md bg-muted px-1.5 py-0.5 font-mono text-xs font-semibold">
            {permission.name}
          </code>
          <span className="text-sm leading-relaxed text-muted-foreground">{permission.reason}</span>
        </li>
      ))}
    </ul>
  );
}

export function PermissionList() {
  return (
    <div>
      <h3 className="text-xl font-semibold">Permissions the extension asks for</h3>
      <PermissionItems className="mt-6" />
    </div>
  );
}
