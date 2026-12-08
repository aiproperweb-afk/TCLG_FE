import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  title: ReactNode;
  image: string;
  imageAlt?: string;
  overlay?: string;
  children?: ReactNode;
  className?: string;
  /** Rounded white lip that overlaps the bottom of the hero (as in the Figma service pages) */
  lip?: boolean;
  objectPosition?: string;
};

export function PageHero({
  title,
  image,
  imageAlt = "",
  overlay = "bg-black/40",
  children,
  className,
  lip = true,
  objectPosition = "center",
}: Props) {
  return (
    <section className={cn("relative isolate flex min-h-[420px] items-end md:min-h-[572px]", className)}>
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
        style={{ objectPosition }}
      />
      <div className={cn("absolute inset-0 -z-10", overlay)} />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
      <div className={cn("mx-auto w-full max-w-[1248px] px-4 pb-16 md:px-6 md:pb-[120px] lg:pl-[52px]", lip && "md:pb-[140px]")}>
        <h1 className="heading-xl max-w-[930px] text-white">{title}</h1>
        {children}
      </div>
      {lip && <div className="absolute inset-x-0 bottom-0 h-6 rounded-t-[12px] bg-white md:h-[60px]" />}
    </section>
  );
}
