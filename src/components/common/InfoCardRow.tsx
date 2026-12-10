import Image from "next/image";
import type { MediaCard } from "@/types/content";

type Info = MediaCard & { meta?: string[]; footer?: string };

/** Dark band with white info cards (Figma: "Discover World-Class Hotel Brands", "Trending Sport packages"). */
export function InfoCardRow({ title, cards }: { title: string; cards: Info[] }) {
  return (
    <section className="bg-night py-16 md:py-20">
      <div className="container-site">
        <h2 className="heading-lg mb-10 text-center text-white md:mb-12">{title}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <article key={`${c.title}-${i}`} className="flex flex-col overflow-hidden rounded-[10px] bg-white">
              <div className="relative aspect-[240/180]">
                <Image quality={90} src={c.image.src} alt={c.image.alt} fill sizes="(min-width:1024px) 300px, 50vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-4 md:p-5">
                <h3 className="font-figtree text-base font-semibold text-ink">{c.title}</h3>
                {c.meta?.map((m) => (
                  <p key={m} className="text-xs text-ink/60">
                    {m}
                  </p>
                ))}
                {c.description && <p className="text-sm leading-relaxed text-ink/60">{c.description}</p>}
                {c.footer && <p className="mt-auto pt-3 font-figtree text-sm font-semibold text-ink">{c.footer}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
