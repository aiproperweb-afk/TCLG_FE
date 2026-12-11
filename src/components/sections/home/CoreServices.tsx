import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CORE_SERVICE_DETAILS, CORE_SERVICES } from "@/constants/content/home";
import { cn } from "@/lib/utils";

type Tile = {
  title: string;
  href: string;
  image: { src: string; alt: string };
  /** Optional bullet list shown when the card is hovered (e.g. Sports Travel). */
  details?: string[];
};

export const coreServicesContent = {
  title: "Our Core Services",
  services: CORE_SERVICES.map(({ title, href, image }): Tile => ({
    title,
    href,
    image,
    details: CORE_SERVICE_DETAILS[href],
  })),
};

export type CoreServicesContent = typeof coreServicesContent;

/** Rows repeat the 2 · 3 · 2 rhythm of the design, so tiles can be added or removed freely. */
const ROW_SIZES = [2, 3, 2];

function toRows(services: Tile[]) {
  const rows: Tile[][] = [];
  let index = 0;
  for (let r = 0; index < services.length; r++) {
    const size = ROW_SIZES[r % ROW_SIZES.length];
    rows.push(services.slice(index, index + size));
    index += size;
  }
  return rows;
}

export function CoreServices({ content = coreServicesContent }: { content?: CoreServicesContent }) {
  return (
    <section className="container-wide py-12 md:py-20">
      <h2 className="heading-lg mb-10 text-center text-plum md:mb-12">{content.title}</h2>
      <div className="flex flex-col gap-6">
        {toRows(content.services).map((row, r) => (
          <div key={r} className={cn("grid gap-6", row.length >= 3 ? "lg:grid-cols-3" : row.length === 2 && "md:grid-cols-2")}>
            {row.map((service, i) => (
              <ServiceTile key={`${r}-${i}`} service={service} wide={row.length < 3} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function ServiceTile({ service, wide }: { service: Tile; wide: boolean }) {
  const details = service.details?.filter(Boolean).length ? service.details.filter(Boolean) : undefined;
  return (
    <Link href={service.href || "#"} className="group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[10px] bg-charcoal md:min-h-[360px]">
      <Image quality={90}
        src={service.image.src}
        alt={service.image.alt}
        fill
        sizes={wide ? "(min-width:768px) 50vw, 100vw" : "(min-width:1024px) 33vw, 100vw"}
        // Cards get wider than their photos on many screens; crop from near the top so faces stay in.
        className="object-cover object-[center_15%] transition-transform duration-700 group-[:hover]:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(16,12,8,0.8)] to-[rgba(16,12,8,0)] to-60%" />
      {details && (
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/10 transition-opacity duration-300 can-reveal:opacity-0 can-reveal:group-[:hover]:opacity-100 group-focus-visible:opacity-100" />
      )}
      {/* Only the heading shows until the card is hovered or focused; only phones and tablets without a mouse show everything. */}
      <div className="relative flex flex-col px-6 pt-6 pb-7 text-left md:px-8 lg:px-6 xl:px-8">
        <h3 className="max-w-[280px] font-display text-2xl leading-8 text-white sm:text-3xl sm:leading-10 md:text-[34px] lg:text-[28px] xl:text-[34px]">{service.title}</h3>
        {details && (
          <div data-no-motion className="grid transition-all duration-300 can-reveal:grid-rows-[0fr] can-reveal:opacity-0 can-reveal:group-[:hover]:grid-rows-[1fr] can-reveal:group-[:hover]:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100">
            <ul className="flex w-fit min-h-0 flex-col overflow-hidden">
              {details.map((d, i) => (
                <li key={i} className="flex items-center gap-2 border-b border-white/20 py-1 text-[11px] leading-4 font-medium sm:gap-2.5 sm:leading-5 text-white first:mt-3 sm:text-sm xl:text-base">
                  <span className="size-1.5 shrink-0 rounded-full bg-white sm:size-2" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <span className="absolute right-6 bottom-7 grid size-[35px] place-items-center rounded-full border border-white/70 text-white opacity-0 transition-opacity group-[:hover]:opacity-100">
        <ArrowUpRight className="size-4" />
      </span>
    </Link>
  );
}
