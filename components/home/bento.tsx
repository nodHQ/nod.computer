import { Mark } from "@/components/brand/mark";
import { Section } from "@/components/ui/section";
import { site } from "@/content/links";
import { reveal, rule } from "@/lib/styles";
import { BentoCell } from "./bento-cell";

export function Bento() {
  return (
    <Section label="About nod">
      <div className={`grid border ${rule} lg:grid-cols-3 lg:grid-rows-2 ${reveal}`}>
        <BentoCell
          index={1}
          title="Creed"
          className={`min-h-96 border-b ${rule} lg:col-span-2 lg:row-span-2 lg:border-r lg:border-b-0`}
          art={
            <Mark
              sliceClassName="motion-safe:animate-breathe"
              className="pointer-events-none absolute -top-16 -right-16 size-72 text-ink/[0.06] lg:-top-24 lg:-right-24 lg:size-[28rem]"
            />
          }
        >
          <p className="max-w-xl font-mono text-2xl leading-snug text-balance">&ldquo;{site.creed}&rdquo;</p>
        </BentoCell>

        <BentoCell index={2} title="Open source" action="GitHub" href={site.github} className={`border-b ${rule}`}>
          <p className="font-mono text-sm leading-relaxed">Most of it is open source.</p>
        </BentoCell>

        <BentoCell index={3} title="Still tinkering">
          <p className="font-mono text-sm leading-relaxed">There&rsquo;s more on the workbench.</p>
        </BentoCell>
      </div>
    </Section>
  );
}
