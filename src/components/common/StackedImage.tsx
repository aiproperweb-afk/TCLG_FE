import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  src: string;
  alt: string;
  backSrc?: string;
  /** Which side the faded "stack" cards peek out from */
  side?: "left" | "right";
  className?: string;
};

/**
 * Photo with two faded cards stacked behind it — a recurring motif in the
 * Figma service pages (MICE, Luxury, Wedding, Concert).
 */
export function StackedImage({ src, alt, backSrc, side = "left", className }: Props) {
  const back = backSrc ?? src;
  const left = side === "left";
  return (
    <div className={cn("relative mx-auto aspect-[688/553] w-full max-w-[688px]", className)}>
      <div
        className={cn(
          "absolute top-[17%] bottom-[17%] w-[83%] overflow-hidden rounded-[31px] opacity-20",
          left ? "left-0" : "right-0",
        )}
      >
        <Image quality={90} src={back} alt="" fill sizes="560px" className="object-cover" />
      </div>
      <div
        className={cn(
          "absolute top-[9%] bottom-[9%] w-[91%] overflow-hidden rounded-[31px] shadow-lg",
          left ? "left-[3.5%]" : "right-[3.5%]",
        )}
      >
        <Image quality={90} src={back} alt="" fill sizes="620px" className="object-cover" />
      </div>
      <div
        className={cn(
          "absolute inset-y-0 w-[93%] overflow-hidden rounded-[31px] shadow-xl",
          left ? "right-0" : "left-0",
        )}
      >
        <Image quality={90} src={src} alt={alt} fill sizes="(min-width:1024px) 850px, 130vw" className="object-cover" />
      </div>
    </div>
  );
}
