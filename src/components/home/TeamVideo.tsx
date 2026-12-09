"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

/** "Meet the Childs Real Estate Utah Team" — YouTube Short on @reelestatewithammon. */
const VIDEO_ID = "745eeSdQ3ok";
const VIDEO_TITLE = "Meet the Childs Real Estate Utah Team";

/**
 * Shows the team photo with a play button. YouTube only loads after a click,
 * so the homepage stays fast and no YouTube cookies are set until then.
 */
export function TeamVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative h-[520px] md:h-[640px] bg-black">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&playsinline=1`}
          title={VIDEO_TITLE}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 mx-auto h-full w-full max-w-[360px] md:max-w-none md:w-auto md:aspect-[9/16]"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 w-full h-full"
          aria-label={`Play video: ${VIDEO_TITLE}`}
        >
          <Image
            src="/images/team/ammon-tasha-standing.jpg"
            alt="Ammon and Tasha Childs"
            width={1201}
            height={1800}
            className="w-full h-full object-cover object-[50%_15%]"
          />
          <span className="absolute inset-0 bg-black/15 group-hover:bg-black/25 transition-colors" />
          <span className="absolute top-5 right-5 md:top-6 md:right-6 inline-flex items-center gap-3 bg-ink/85 text-white pl-2 pr-4 py-2 font-semibold text-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-ink transition-transform group-hover:scale-110">
              <Play className="h-5 w-5 translate-x-[1px]" fill="currentColor" />
            </span>
            Meet the team
          </span>
        </button>
      )}
      {!playing && (
        <div className="pointer-events-none absolute left-0 bottom-0 bg-gold text-ink px-6 py-4 font-display text-2xl md:text-[28px] leading-tight">
          Ammon &amp; Tasha Childs
        </div>
      )}
    </div>
  );
}
