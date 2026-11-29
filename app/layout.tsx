import type { Metadata } from "next";
import { Geist_Mono, Instrument_Serif } from "next/font/google";
import { ViewTransition } from "react";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { site } from "@/content/links";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s / ${site.name}` },
  description: `${site.tagline} ${site.about}`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink selection:bg-ink selection:text-paper">
        <Header />
        <ViewTransition>
          <div className="flex flex-1 flex-col">{children}</div>
        </ViewTransition>
        <Footer />
      </body>
    </html>
  );
}
