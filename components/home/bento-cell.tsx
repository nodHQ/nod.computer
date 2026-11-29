import type { ReactNode } from "react";
import { DottedFrame } from "@/components/ui/dotted-frame";
import { frameReveal } from "@/components/ui/dotted-button";
import { label } from "@/lib/styles";

type BentoCellProps = {
  index: number;
  title: string;
  action?: string;
  href?: string;
  className?: string;
  art?: ReactNode;
  children: ReactNode;
};

const cell = "group relative flex min-h-64 flex-col justify-between gap-12 overflow-hidden p-8 outline-none";

// One bento cell: numbered label on top, content and action at the bottom, optional art behind.
// Linked cells invert to ink on hover, the way a pressed key would.
export function BentoCell({ index, title, action, href, className = "", art, children }: BentoCellProps) {
  const body = (
    <>
      <DottedFrame className={href ? frameReveal : "hidden"} />
      {art}
      <span className={`${label} text-muted transition-colors duration-300 group-hover:text-current`}>
        {String(index).padStart(2, "0")} / {title}
      </span>
      <div className="relative space-y-8">
        {children}
        {action && (
          <span className={`${label} flex items-center justify-between`}>
            {action}
            {href && <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>}
          </span>
        )}
      </div>
    </>
  );

  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`${cell} transition-colors duration-300 hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper ${className}`}
    >
      {body}
    </a>
  ) : (
    <div className={`${cell} ${className}`}>{body}</div>
  );
}
