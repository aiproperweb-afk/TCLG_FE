import Image from "next/image";
import { CORE_TEAM } from "@/constants/content/shared";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { TeamMember } from "@/types/content";

export const teamGridContent = {
  title: "Our Core Team",
  eyebrow: "",
  members: CORE_TEAM,
};

export type TeamGridContent = { title: string; eyebrow: string; members: TeamMember[] };

export function TeamGrid({
  title,
  eyebrow,
  content,
}: {
  title?: string;
  eyebrow?: string;
  content?: TeamGridContent;
}) {
  const data = content ?? { ...teamGridContent, title: title ?? teamGridContent.title, eyebrow: eyebrow ?? "" };
  return (
    <section className="container-site py-12 md:py-20">
      <SectionHeading title={data.title} eyebrow={data.eyebrow || undefined} className="mb-10 md:mb-14" />
      <ul className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
        {data.members.map((m, i) => (
          <li key={i} className="flex flex-col items-center text-center">
            <div className="relative mb-5 size-32 overflow-hidden rounded-full md:size-[160px] lg:size-[180px]">
              <Image quality={90} src={m.image.src} alt={m.image.alt} fill sizes="180px" className="object-cover" />
            </div>
            <p className="font-display text-xl text-ink md:text-2xl">{m.name}</p>
            <p className="mt-1 font-figtree text-base text-ink/80">{m.role}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
