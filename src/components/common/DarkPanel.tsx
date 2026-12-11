import Image from "next/image";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Props = {
  title: string;
  subtitle?: string;
  /** Bullet points; a leading "TCLG" is highlighted in brand green. */
  bullets: string[];
  image: { src: string; alt: string };
  cta?: { label: string; href: string };
  className?: string;
  children?: ReactNode;
};

/** Dark rounded block with bullets + photo (Figma: "MICE Trips", "Corporate Events" block). */
export function DarkPanel({ title, subtitle, bullets, image, cta, className, children }: Props) {
  return (
    <section className={cn("container-wide py-12 md:py-16", className)}>
      <div className="relative grid gap-10 overflow-hidden rounded-[24px] bg-night p-6 text-white md:p-12 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-[45px] lg:pr-[45px] lg:pl-[73px]">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-10 left-[10%] h-1/2 w-[30%] bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:10px_10px]"
        />
        <div className="relative flex flex-col gap-7">
          <div className="flex flex-col gap-5">
            <h2 className="heading-lg">{title}</h2>
            {subtitle && <p className="font-display text-2xl leading-snug md:text-[29px]">{subtitle}</p>}
          </div>
          <ul className="flex list-disc flex-col gap-4 pl-6 text-base marker:text-brand md:text-lg">
            {bullets.map((b) => (
              <li key={b}>
                {b.startsWith("TCLG") ? (
                  <>
                    <strong className="font-bold text-brand">TCLG</strong>
                    {b.slice(4)}
                  </>
                ) : (
                  b
                )}
              </li>
            ))}
          </ul>
          {children}
          {cta && (
            <ButtonLink href={cta.href} className="self-start">
              {cta.label}
            </ButtonLink>
          )}
        </div>
        <div className="relative aspect-[622/692] w-full overflow-hidden rounded-[24px] sm:aspect-[4/3] lg:aspect-[622/692]">
          <Image quality={90} src={image.src} alt={image.alt} fill sizes="(min-width:1024px) 1050px, 170vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
