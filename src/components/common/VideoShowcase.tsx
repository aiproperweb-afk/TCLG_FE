"use client";

import Image from "next/image";
import { useState } from "react";
import { X } from "lucide-react";

type Props = {
  poster: string;
  /** Optional video URL (mp4 in /public/videos or an embed URL). */
  videoSrc?: string;
  title?: string;
};

/** Dark rounded poster with a large play button (Figma: "TCLG Event Management" video block). */
export function VideoShowcase({ poster, videoSrc, title = "TCLG event highlights" }: Props) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-[1346/674] min-h-[320px] w-full overflow-hidden rounded-[24px] bg-night">
      {playing && videoSrc ? (
        <>
          <video src={videoSrc} autoPlay controls playsInline className="absolute inset-0 size-full bg-black object-contain" title={title} />
          <button
            type="button"
            onClick={() => setPlaying(false)}
            aria-label="Close video"
            className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-black/60 text-white"
          >
            <X className="size-5" />
          </button>
        </>
      ) : (
        <>
          <Image quality={90} src={poster} alt="" fill sizes="100vw" className="object-cover opacity-30" />
          <button
            type="button"
            onClick={() => setPlaying(true)}
            disabled={!videoSrc}
            aria-label={`Play ${title}`}
            className="absolute inset-0 flex flex-col items-center justify-center gap-5 text-white disabled:cursor-default"
          >
            <Image src="/icons/play.svg" alt="" width={149} height={149} className="size-24 transition-transform hover:scale-105 md:size-[149px]" />
            <span className="text-xl md:text-[28px]">Play Now</span>
          </button>
        </>
      )}
    </div>
  );
}
