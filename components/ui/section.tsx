import type { ReactNode } from "react";
import { container, sectionSpace } from "@/lib/styles";

type SectionProps = { label?: string; className?: string; children: ReactNode };

export function Section({ label, className = "", children }: SectionProps) {
  return (
    <section aria-label={label} className={`${container} ${sectionSpace} ${className}`}>
      {children}
    </section>
  );
}
