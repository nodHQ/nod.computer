export type SiteLink = { label: string; href: string; external?: boolean };

export const site = {
  name: "nod",
  url: "https://nod.computer",
  year: 2026,
  tagline: "Software beyond the default.",
  about: "nod makes tools for people who build with AI agents. Most of it is open source.",
  creed: "If it looks like everything else, we’re not done.",
  github: "https://github.com/nodHQ",
  // Set once the X account exists; the footer hides the link until then.
  x: null as string | null,
} as const;

export const footerLinks: readonly SiteLink[] = [
  ...(site.x ? [{ label: "X", href: site.x, external: true }] : []),
  { label: "GitHub", href: site.github, external: true },
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
];

export const film = {
  full: "/film/nod.mp4",
  poster: "/film/poster.jpg",
} as const;
