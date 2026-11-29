// Product lines are drafts until approved by the CEO.
export type Product = {
  name: string;
  line: string;
  status: "live" | "lab";
  url?: string;
  icon?: string;
};

export const products: readonly Product[] = [
  {
    name: "Octopus",
    line: "Run coding agents in parallel.",
    status: "live",
    url: "https://github.com/toovinod/octopus",
    icon: "/products/octopus.svg",
  },
  {
    name: "Jot",
    line: "Write and publish.",
    status: "live",
    url: "https://usejot.vercel.app",
    icon: "/products/jot.svg",
  },
  {
    name: "Droid",
    line: "A terminal, written from scratch.",
    status: "lab",
  },
];

export const madeProducts = products.filter((product) => product.status === "live");
export const labProducts = products.filter((product) => product.status === "lab");
