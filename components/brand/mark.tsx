import type { SVGProps } from "react";

// A circle cut by one oblique band. Drawn horizontally, then rotated 36deg.
export const MARK_ROTATION = "rotate(36 50 50)";
export const MARK_BODY = "M5.67 68.4H94.33A48 48 0 1 0 5.67 68.4Z";
export const MARK_SLICE = "M14.68 82.5H85.32A48 48 0 0 1 14.68 82.5Z";

type MarkProps = SVGProps<SVGSVGElement> & { sliceClassName?: string };

export function Mark({ sliceClassName, ...props }: MarkProps) {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true" {...props}>
      <g transform={MARK_ROTATION}>
        <path d={MARK_BODY} />
        <path d={MARK_SLICE} className={sliceClassName} />
      </g>
    </svg>
  );
}
