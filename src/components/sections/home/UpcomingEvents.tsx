import { EventGrid } from "@/components/common/EventCard";
import { ButtonLink } from "@/components/ui/Button";
import { UPCOMING_EVENTS } from "@/constants/content/shared";
import { ROUTES } from "@/constants/routes";

export const upcomingEventsContent = {
  title: "Upcoming Global Sporting Events",
  subtitle: "Contact for flight, hotel and travel.",
  cta: { label: "View All Events", href: ROUTES.events as string },
  events: UPCOMING_EVENTS,
};

export type UpcomingEventsContent = typeof upcomingEventsContent;

export function UpcomingEvents({ content = upcomingEventsContent }: { content?: UpcomingEventsContent }) {
  const { title, subtitle, cta, events } = content;
  return (
    <section className="container-wide py-12 md:py-20">
      <div className="mb-10 flex flex-col gap-6 md:mb-[50px] md:flex-row md:items-end md:justify-between">
        <div className="flex max-w-[727px] flex-col gap-4 text-plum">
          <h2 className="heading-lg">{title}</h2>
          {subtitle && <p className="font-display text-xl md:text-[29px]">{subtitle}</p>}
        </div>
        {cta.label && cta.href && (
          <ButtonLink href={cta.href} className="self-start md:self-auto">
            {cta.label}
          </ButtonLink>
        )}
      </div>
      <EventGrid events={events} />
    </section>
  );
}
