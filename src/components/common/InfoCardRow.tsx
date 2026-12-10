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
            <article key={`${c.title}-${i}`} className="flex flex-col overflow-hidden rounded-[12px] bg-white">
              <div className="relative aspect-[240/180]">
                <Image quality={90} src={c.image.src} alt={c.image.alt} fill sizes="(min-width:1024px) 300px, 50vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-1 p-4 font-figtree">
                <h3 className="text-[17px] leading-[23px] font-semibold tracking-[0.17px] text-ink">{c.title}</h3>
                {c.meta?.map((m) => (
                  <p key={m} className="text-sm leading-5 font-light tracking-[0.21px] text-[#665d56]">
                    {m}
                  </p>
                ))}
                {c.description && <p className="text-sm leading-relaxed text-ink/60">{c.description}</p>}
                {c.footer && <p className="mt-auto pt-3 text-[17px] font-semibold tracking-[0.17px] text-ink">{c.footer}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
