import type { ReactNode } from "react";

const corner = "absolute size-2.5 border-ink";

// Print crop marks around a label, like a proof sheet.
export function CropFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative px-8 py-5">
      <span className={`${corner} top-0 left-0 border-t border-l`} />
      <span className={`${corner} top-0 right-0 border-t border-r`} />
      <span className={`${corner} bottom-0 left-0 border-b border-l`} />
      <span className={`${corner} right-0 bottom-0 border-r border-b`} />
      {children}
    </div>
  );
}
