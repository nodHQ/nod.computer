import Link from "next/link";
import { ViewTransition } from "react";
import { Mark } from "@/components/brand/mark";

export function Header() {
  return (
    <header className="flex justify-center px-6 py-6">
      <Link
        href="/"
        aria-label="nod home"
        className="group flex items-center gap-3 outline-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-dotted"
      >
        <ViewTransition name="nod-mark">
          <Mark sliceClassName="motion-safe:animate-cut" className="size-7 transition-transform duration-500 group-hover:rotate-[-18deg]" />
        </ViewTransition>
        <span className="font-mono text-base">nod</span>
      </Link>
    </header>
  );
}
