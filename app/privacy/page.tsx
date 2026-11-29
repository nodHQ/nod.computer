import type { Metadata } from "next";
import { PageShell } from "@/components/site/page-shell";

export const metadata: Metadata = { title: "Privacy" };

// Draft: needs review before launch.
export default function PrivacyPage() {
  return (
    <PageShell title="Privacy" updated="November 29, 2026">
      <p>This site does not use cookies, analytics or trackers, and it does not ask for any personal information.</p>
      <p>It remembers your theme choice in your own browser. That setting never leaves your device.</p>
      <h2>Our products</h2>
      <p>Each nod product has its own privacy policy, linked from its own website.</p>
    </PageShell>
  );
}
