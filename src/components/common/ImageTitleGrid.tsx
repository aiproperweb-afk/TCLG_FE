import Image from "next/image";
import { MapPin } from "lucide-react";
import type { MediaCard } from "@/types/content";

/** Grid of rounded photos with a Marcellus caption (destinations, venues). */
export function ImageTitleGrid({
  title,
  items,
  showPin = false,
}: {
  title: string;
  items: MediaCard[];
  showPin?: boolean;
}) {
  return (
    <section className="container-site py-12 md:py-20">
      <h2 className="heading-lg mb-10 text-center text-plum md:mb-12">{title}</h2>
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <article key={`${item.title}-${i}`} className="flex flex-col gap-4">
            <div className="group relative aspect-[379/252] overflow-hidden rounded-[12px]">
              <Image quality={90}
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="(min-width:1024px) 380px, (min-width:640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-display text-2xl leading-[34px] text-ink md:text-[28px]">{item.title}</h3>
              {item.description && (
                <p className="flex items-center gap-1.5 text-sm text-ink max-md:justify-center">
                  {showPin && <MapPin className="size-3.5 fill-ink text-white" />}
                  {item.description}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
