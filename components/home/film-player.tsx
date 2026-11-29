"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { DottedFrame } from "@/components/ui/dotted-frame";
import { film } from "@/content/links";
import { label } from "@/lib/styles";

const reducedMotion = "(prefers-reduced-motion: reduce)";
const subscribe = (onChange: () => void) => {
  const query = matchMedia(reducedMotion);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

// The nod film, playing in the page. Muted by default, paused while off screen.
export function FilmPlayer() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const reduced = useSyncExternalStore(subscribe, () => matchMedia(reducedMotion).matches, () => false);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduced) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduced]);

  const toggleSound = () => {
    const video = ref.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  return (
    <div className="group relative aspect-video w-full overflow-hidden bg-night">
      <video
        ref={ref}
        src={film.full}
        poster={film.poster}
        muted
        loop
        playsInline
        preload="metadata"
        controls={reduced}
        aria-label="The nod film"
        className="size-full object-cover"
      />
      {!reduced && (
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={!muted}
          className={`group/sound absolute right-4 bottom-4 px-3 py-2 text-day outline-none ${label} opacity-60 transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100`}
        >
          <DottedFrame />
          {muted ? "Sound off" : "Sound on"}
        </button>
      )}
    </div>
  );
}
