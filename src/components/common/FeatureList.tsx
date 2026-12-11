import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Item = { title: string; description?: string; active?: boolean };

/** Divider list in muted Marcellus type (Figma: "Explore the World…", "Luxury Travel Services"). */
export function FeatureList({ items, className, plain }: { items: Item[]; className?: string; plain?: boolean }) {
  return (
    <ul data-center className={cn("flex flex-col border-t border-line", className)}>
      {items.map((item) => (
        <li key={item.title} className="border-b border-line py-4 md:py-[19px]">
          <p
            className={cn(
              plain
                ? "font-figtree text-xl font-medium md:text-2xl md:leading-[34px]"
                : "font-display text-xl leading-snug md:text-[28px] md:leading-[34px]",
              item.active ? "text-plum" : "text-muted max-md:text-plum",
            )}
          >
            {item.title}
          </p>
          {item.description && <p className="mt-2.5 text-base text-[#211e23] max-md:hidden md:text-lg">{item.description}</p>}
        </li>
      ))}
    </ul>
  );
}

/** Heading + content column next to a visual. Used across service pages. */
export function SplitSection({
  visual,
  children,
  reverse,
  className,
}: {
  visual: ReactNode;
  children: ReactNode;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <section className={cn("container-site py-12 md:py-20", className)}>
      <div
        className={cn(
          "grid items-center gap-10 lg:gap-16",
          reverse ? "lg:grid-cols-[1.4fr_1fr]" : "lg:grid-cols-[1fr_1.4fr]",
        )}
      >
        <div className={cn("flex flex-col gap-5", reverse && "lg:order-2")}>{children}</div>
        <div className={cn(reverse && "lg:order-1")}>{visual}</div>
      </div>
    </section>
  );
}
