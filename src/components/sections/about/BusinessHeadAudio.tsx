"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/**
 * "Voice from Business Head" mini player. Set NEXT_PUBLIC_BUSINESS_HEAD_AUDIO to an
 * audio file URL (e.g. /videos/business-head.mp3) to enable playback.
 */
export function BusinessHeadAudio() {
  const src = process.env.NEXT_PUBLIC_BUSINESS_HEAD_AUDIO;
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(112);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onTime = () => setTime(a.currentTime);
    const onMeta = () => setDuration(a.duration || 112);
    const onEnd = () => setPlaying(false);
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("loadedmetadata", onMeta);
    a.addEventListener("ended", onEnd);
    return () => {
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("loadedmetadata", onMeta);
      a.removeEventListener("ended", onEnd);
    };
  }, []);

  const toggle = () => {
    const a = audioRef.current;
    if (!a || !src) return;
    if (playing) a.pause();
    else void a.play();
    setPlaying(!playing);
  };

  return (
    <div className="flex w-full max-w-[350px] items-center gap-3 rounded-[10px] bg-white p-2 pr-4 shadow-lg">
      {src && <audio ref={audioRef} src={src} preload="metadata" />}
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
            disabled={!src}
            aria-label={playing ? "Pause" : "Play"}
            className="text-ink disabled:opacity-70"
          >
            {playing ? <Pause className="size-4 fill-ink" /> : <Play className="size-4 fill-ink" />}
          </button>
          <div className="h-1 flex-1 rounded-full bg-black/10">
            <div className="h-full rounded-full bg-brand" style={{ width: `${(time / duration) * 100}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
