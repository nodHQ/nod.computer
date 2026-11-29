import type { ReactNode } from "react";
import { Section } from "@/components/ui/section";
import { label, rise } from "@/lib/styles";

type PageShellProps = { title: string; updated: string; children: ReactNode };

export function PageShell({ title, updated, children }: PageShellProps) {
  return (
    <main className="flex-1">
      <Section label={title} className={`max-w-2xl ${rise}`}>
        <h1 className="font-mono text-2xl">{title}</h1>
        <p className={`${label} mt-4 text-muted`}>Updated {updated}</p>
        <div className="mt-12 space-y-6 font-mono text-sm leading-relaxed text-muted [&_h2]:pt-6 [&_h2]:text-ink">
          {children}
        </div>
      </Section>
    </main>
  );
}
