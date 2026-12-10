"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Length of the shipped recording, shown until the browser has read the file. */
const FALLBACK_SECONDS = 92;

/**
 * "Voice from Business Head" mini player. NEXT_PUBLIC_BUSINESS_HEAD_AUDIO can point
 * to a different recording than the one shipped with the site.
 */
export function BusinessHeadAudio() {
  const src = process.env.NEXT_PUBLIC_BUSINESS_HEAD_AUDIO || "/audio/business-head.mp3";
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(FALLBACK_SECONDS);

  const readDuration = () => {
    const length = audioRef.current?.duration;
    if (length && Number.isFinite(length)) setDuration(length);
  };
  // The file's details can arrive before React is listening for them.
  useEffect(readDuration, []);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) void a.play();
    else a.pause();
  };

  return (
    <div className="flex w-full max-w-[350px] items-center gap-3 rounded-[10px] bg-white p-2 pr-4 shadow-lg">
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onLoadedMetadata={readDuration}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <div className="relative size-[60px] shrink-0 overflow-hidden rounded-md">
        <Image src="/images/about/business-head.webp" alt="Meghdoot Sur, Business Head" fill sizes="60px" className="object-cover" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="text-xs font-bold tracking-wide text-ink uppercase">Voice from Business Head</p>
        <p className="text-[11px] text-ink/70">
          {fmt(time)} / {fmt(duration)}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause" : "Play"}
            className="text-ink"
          >
            {playing ? <Pause className="size-4 fill-ink" /> : <Play className="size-4 fill-ink" />}
          </button>
          <div className="relative h-1 flex-1 rounded-full bg-black/10">
            <div className="h-full rounded-full bg-brand" style={{ width: `${Math.min(100, (time / duration) * 100)}%` }} />
            <input
              type="range"
              min={0}
              max={duration}
              step="any"
              value={time}
              aria-label="Seek"
              aria-valuetext={`${fmt(time)} of ${fmt(duration)}`}
              onChange={(event) => {
                const next = Number(event.target.value);
                if (audioRef.current) audioRef.current.currentTime = next;
                setTime(next);
              }}
              className="absolute inset-x-0 -top-2 h-5 w-full cursor-pointer opacity-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
