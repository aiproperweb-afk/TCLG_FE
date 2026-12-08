import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Props = ComponentProps<"button"> & { direction: "prev" | "next" };

/** White circular carousel arrow used throughout the design (52px). */
export function ArrowButton({ direction, className, ...props }: Props) {
  const Icon = direction === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      aria-label={direction === "prev" ? "Previous" : "Next"}
      className={cn(
        "grid size-11 place-items-center rounded-full bg-white text-ink shadow-md transition hover:scale-105 disabled:opacity-40 md:size-[52px]",
        className,
      )}
      {...props}
    >
      <Icon className="size-5" strokeWidth={2.25} />
    </button>
  );
}
