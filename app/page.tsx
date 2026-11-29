import { Bento } from "@/components/home/bento";
import { Hero } from "@/components/home/hero";
import { MadeSection } from "@/components/home/made-section";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <MadeSection />
      <Bento />
    </main>
  );
}
