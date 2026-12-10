import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  title: ReactNode;
  eyebrow?: string;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  descriptionClassName?: string;
  as?: "h1" | "h2" | "h3";
};

export function SectionHeading({
  title,
  eyebrow,
  description,
  align = "center",
  tone = "dark",
  className,
  descriptionClassName,
  as: Tag = "h2",
}: Props) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "mx-auto max-w-[856px] items-center text-center" : "items-start",
        className,
      )}
    >
      {eyebrow && (
        <p className="font-figtree text-sm font-semibold tracking-[3px] text-brand uppercase">
          {eyebrow}
        </p>
      )}
      <Tag className={cn("heading-lg", tone === "dark" ? "text-plum" : "text-white")}>{title}</Tag>
      {description && (
        <div
          className={cn(
            "text-base md:text-lg",
            tone === "dark" ? "text-plum/80" : "text-white/85",
            descriptionClassName,
          )}
        >
          {description}
        </div>
      )}
    </div>
  );
}
