"use client";

import Image from "next/image";
import { useState } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  poster: string;
  /** Optional video URL (mp4 in /public/videos or an embed URL). */
  videoSrc?: string;
  title?: string;
  posterAlt?: string;
  /** The small, square-cornered player beside the About text. */
  compact?: boolean;
};

/** Dark rounded poster with a large play button (Figma: "TCLG Event Management" video block). */
export function VideoShowcase({ poster, videoSrc, title = "TCLG event highlights", posterAlt = "", compact = false }: Props) {
  const [playing, setPlaying] = useState(false);
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-night",
        compact ? "aspect-[578/325]" : "aspect-[1346/674] min-h-[320px] rounded-[24px]",
      )}
    >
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
          <Image quality={90} src={poster} alt={posterAlt} fill sizes="100vw" className={cn("object-cover", !compact && "opacity-30")} />
          <button
            type="button"
            onClick={() => setPlaying(true)}
            disabled={!videoSrc}
            aria-label={`Play ${title}`}
            className="absolute inset-0 flex flex-col items-center justify-center gap-5 text-white disabled:cursor-default"
          >
            <Image
              src="/icons/play.svg"
              alt=""
              width={149}
              height={149}
              className={cn("transition-transform cursor-pointer hover:scale-105", compact ? "size-[77px]" : "size-24 md:size-[149px]")}
            />
            {!compact && <span className="text-xl md:text-[28px]">Play Now</span>}
          </button>
        </>
      )}
    </div>
  );
}
