"use client";

import { useState } from "react";
import { Play } from "lucide-react";

/** Zeigt nur das Vorschaubild; die Videodatei wird erst nach dem Klick geladen. */
export default function ClickToPlayVideo({ src, poster, title, playLabel }: { src: string; poster: string; title: string; playLabel: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      // eslint-disable-next-line jsx-a11y/media-has-caption
      <video controls autoPlay playsInline aria-label={title} poster={poster} className="block aspect-video max-h-[80svh] w-full object-contain">
        <source src={src} type="video/mp4" />
      </video>
    );
  }

  return (
    <button type="button" onClick={() => setPlaying(true)} aria-label={playLabel} className="group relative block aspect-video w-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt="" width={1280} height={720} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      <span aria-hidden="true" className="absolute inset-0 bg-ink/20 transition-colors duration-300 group-hover:bg-ink/10" />
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-white shadow-lifted transition-transform duration-300 group-hover:scale-105 sm:h-20 sm:w-20"
      >
        <Play className="ml-1 h-7 w-7" />
      </span>
    </button>
  );
}
