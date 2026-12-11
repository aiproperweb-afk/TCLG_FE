import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  title: ReactNode;
  image: string;
  imageAlt?: string;
  overlay?: string;
  children?: ReactNode;
  /** Shown just above the title, e.g. the audio player. */
  above?: ReactNode;
  className?: string;
  objectPosition?: string;
};

export function PageHero({
  title,
  image,
  imageAlt = "",
  overlay = "bg-black/40",
  children,
  above,
  className,
  objectPosition = "center",
}: Props) {
  return (
    <section className={cn("relative isolate flex min-h-[420px] items-end overflow-hidden md:min-h-[572px] min-[1600px]:min-h-[660px]", className)}>
      <Image quality={90}
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="(max-width: 768px) 250vw, 100vw"
        className="-z-20 object-cover"
        style={{ objectPosition }}
      />
      <div className={cn("absolute inset-0 -z-10", overlay)} />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
      <div className="mx-auto w-full max-w-[1296px] px-4 pb-12 max-sm:text-center md:px-6 md:pb-20">
        {above && <div className="mb-8">{above}</div>}
        <h1 className="heading-xl max-w-[1100px] text-white">{title}</h1>
        {children}
      </div>
    </section>
  );
}
