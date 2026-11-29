// A dotted square border drawn in SVG so its dashes can march.
export function DottedFrame({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`pointer-events-none absolute inset-0 size-full overflow-visible ${className ?? ""}`}>
      <rect
        width="100%"
        height="100%"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 3"
        className="motion-safe:group-hover:animate-march motion-safe:group-focus-visible:animate-march"
      />
    </svg>
  );
}
