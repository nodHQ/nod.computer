import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { DottedFrame } from "./dotted-frame";

type DottedButtonProps = {
  href?: string;
  icon?: string;
  external?: boolean;
  framed?: boolean;
  children: ReactNode;
};

export const dottedLabel =
  "group relative inline-flex items-center gap-3 px-3 py-2 font-mono text-xs uppercase tracking-[0.3em] outline-none";

export const frameReveal =
  "opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100";

// A mono label with a dotted frame. Renders a link when given an href.
export function DottedButton({ href, icon, external, framed, children }: DottedButtonProps) {
  const content = (
    <>
      <DottedFrame className={framed ? undefined : frameReveal} />
      {icon && (
        <Image
          src={icon}
          alt=""
          width={16}
          height={16}
          className="size-4 rounded-[4px] grayscale transition duration-300 group-hover:-rotate-6 group-hover:grayscale-0 group-focus-visible:grayscale-0"
        />
      )}
      {children}
    </>
  );

  if (!href) return <span className={dottedLabel}>{content}</span>;
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={dottedLabel}>
      {content}
    </a>
  ) : (
    <Link href={href} className={dottedLabel}>
      {content}
    </Link>
  );
}
