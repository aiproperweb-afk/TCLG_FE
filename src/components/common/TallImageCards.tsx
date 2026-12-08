import Image from "next/image";
import type { MediaCard } from "@/types/content";

/** Sand section with three tall photo cards (Figma: "Corporate Services", "Luxury Travel Services"). */
export function TallImageCards({ title, cards }: { title: string; cards: MediaCard[] }) {
  return (
    <section className="bg-sand py-16 md:py-24">
      <div className="container-site">
        <h2 className="heading-lg mb-10 text-center text-ink md:mb-16">{title}</h2>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <article
              key={c.title}
              className="group relative aspect-[421/654] overflow-hidden rounded-[12px] bg-ink sm:last:col-span-2 lg:last:col-span-1"
            >
              <Image
                src={c.image.src}
                alt={c.image.alt}
                fill
                sizes="(min-width:1024px) 420px, (min-width:640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/0 to-black/30" />
              <div className="absolute inset-x-0 top-0 p-8">
                <h3 className="font-display text-[28px] leading-[34px] text-white">{c.title}</h3>
                {c.description && (
                  <p className="mt-3 max-w-[300px] translate-y-2 font-figtree text-base font-light text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {c.description}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
