import Image from "next/image";
import { cn } from "@/lib/utils";
import type { SportingEvent } from "@/types/content";

export function EventCard({ event }: { event: SportingEvent }) {
  return (
    <article className="flex min-w-0 flex-col gap-[18px]">
      <div className="relative aspect-[430/300] overflow-hidden rounded-[10px] border border-black/5">
        <Image
          src={event.image.src}
          alt={event.image.alt}
          fill
          sizes="(min-width:1024px) 420px, (min-width:640px) 50vw, 100vw"
          className={cn(
            "object-cover transition-transform duration-500",
            event.comingSoon ? "opacity-40 blur-[2px]" : "hover:scale-105",
          )}
        />
      </div>
      <div className="flex flex-col gap-1 text-ink-soft">
        <h3 className="truncate font-display text-2xl leading-[34px] md:text-[28px]" title={event.title}>
          {event.title}
        </h3>
        <p className={cn("text-[17px] tracking-[-0.085px]", event.comingSoon && "text-[#9e9e9e] blur-[2px]")}>
          {event.date}
        </p>
      </div>
    </article>
  );
}

export function EventGrid({ events }: { events: SportingEvent[] }) {
  return (
    <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((e, i) => (
        <EventCard key={`${e.title}-${i}`} event={e} />
      ))}
    </div>
  );
}
