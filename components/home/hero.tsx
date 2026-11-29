import { container, rise, sectionSpace } from "@/lib/styles";
import { site } from "@/content/links";
import { FilmPlayer } from "./film-player";

export function Hero() {
  return (
    <section aria-label="Intro" className={`${container} ${sectionSpace} flex flex-col items-center gap-12 text-center`}>
      <div className="flex flex-col items-center gap-8">
        <h1 className={`max-w-5xl font-serif text-6xl leading-[0.95] text-balance italic sm:text-8xl lg:text-9xl ${rise} [animation-delay:150ms]`}>
          {site.tagline}
        </h1>
        <p className={`max-w-md font-mono text-sm leading-relaxed text-balance text-muted ${rise} [animation-delay:300ms]`}>
          {site.about}
        </p>
      </div>
      <div className={`w-full ${rise} [animation-delay:450ms]`}>
        <FilmPlayer />
      </div>
    </section>
  );
}
