import type { Metadata } from "next";
import { PageShell } from "@/components/site/page-shell";

export const metadata: Metadata = { title: "Terms" };

// Draft: needs review before launch.
export default function TermsPage() {
  return (
    <PageShell title="Terms" updated="November 29, 2026">
      <p>This site is provided as is, for information about nod and its products.</p>
      <h2>Our products</h2>
      <p>Each nod product has its own terms, linked from its own website.</p>
      <h2>Open source</h2>
      <p>Open source projects are licensed under the license in their repository.</p>
    </PageShell>
  );
}
