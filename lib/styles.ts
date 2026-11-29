// Shared class strings so every section, label and reveal looks the same.

// One content width and side padding for every block on the page.
export const container = "mx-auto w-full max-w-6xl px-6";

// One vertical rhythm for every section.
export const sectionSpace = "py-16 sm:py-24";

// Small uppercase mono label used for buttons, card labels and footer.
export const label = "font-mono text-xs tracking-[0.3em] uppercase";

// One-time rise on load.
export const rise = "motion-safe:animate-rise";

// Rise as the element scrolls into view, in CSS only (no scroll script).
export const reveal =
  "motion-safe:supports-[animation-timeline:view()]:animate-reveal [animation-timeline:view()] [animation-range:entry_10%_cover_25%]";

// Dotted hairline color used for every divider.
export const rule = "border-dotted border-ink/25";
