import { ACHIEVEMENTS } from "@/constants/content/home";

export const achievementsContent = {
  title: "Our Achievements",
  stats: ACHIEVEMENTS,
};

export type AchievementsContent = typeof achievementsContent;

export function Achievements({ content = achievementsContent }: { content?: AchievementsContent }) {
  return (
    <section className="container-site py-14 md:py-20" aria-label={content.title}>
      <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-center xl:gap-[58px]">
        <h2 className="shrink-0 font-display text-[22px] text-black">{content.title}</h2>
        <dl className="grid grid-cols-1 gap-4 text-plum sm:grid-cols-3 xl:gap-[30px]">
          {content.stats.map((a, i) => (
            // "!" on phones: an alignment saved in the CMS applies to every screen and would pull these left.
            <div key={i} className="flex flex-col-reverse gap-1.5 border-l border-plum/16 py-3 pl-5 max-md:items-center! max-md:self-stretch! max-md:px-2 max-md:text-center max-sm:border-t max-sm:border-l-0 max-sm:first:border-t-0 xl:min-w-[280px]">
              <dt className="text-lg leading-6 font-medium md:text-xl xl:whitespace-nowrap">{a.label}</dt>
              <dd className="font-display text-4xl tracking-[-0.48px] md:text-5xl md:leading-[52px]">{a.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
