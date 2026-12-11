import Image from "next/image";
import { cn } from "@/lib/utils";
import { ContactForm } from "./ContactForm";

export const contactSectionContent = {
  title: "Contact Us",
  description: "Have questions or need more information? Get in touch with our travel experts.",
  photos: [
    { src: "/images/contact/stadium.webp", alt: "Fans at a cricket stadium" },
    { src: "/images/contact/performer.webp", alt: "Performer on stage at a signature event" },
  ],
  background: { src: "/images/contact/venue-bg.webp", alt: "" },
  /** "panel" = dark rounded card with venue backdrop; "plain" = white background. */
  appearance: "panel" as "panel" | "plain",
};

export type ContactSectionContent = typeof contactSectionContent;

type Props = {
  variant?: "panel" | "plain";
  className?: string;
  content?: ContactSectionContent;
};

/**
 * The recurring "Contact Us" block: two photos + enquiry form. Its text and pictures
 * are editable in the CMS; the form's fields and submission stay in code.
 */
export function ContactSection({ variant, className, content }: Props) {
  const data = content ?? { ...contactSectionContent, appearance: variant ?? contactSectionContent.appearance };
  const dark = data.appearance !== "plain";
  const [first, second] = data.photos;

  return (
    <section className={cn("container-wide py-12 md:py-20", className)} aria-label={data.title}>
      <div className={cn("relative overflow-hidden", dark && "rounded-[24px] bg-night px-4 py-10 sm:px-5 md:px-8 md:py-16 lg:px-[62px] lg:py-[100px]")}>
        {dark && (
          <>
            {data.background.src && (
              <Image quality={90} src={data.background.src} alt={data.background.alt} fill sizes="100vw" className="object-cover opacity-20" />
            )}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(29,29,32,0)_0%,rgba(29,29,32,1)_100%)] opacity-60" />
          </>
        )}

        <div className="relative grid items-center gap-10 lg:items-stretch lg:grid-cols-[minmax(0,681px)_minmax(0,555px)] lg:justify-between">
          <div className="hidden grid-cols-[315fr_340fr] gap-5 sm:grid">
            {first && (
              <div className="relative aspect-[315/400] overflow-hidden lg:aspect-auto lg:min-h-[578px] rounded-[22px]">
                <Image quality={90} src={first.src} alt={first.alt} fill sizes="(min-width:1024px) 900px, 100vw" className="object-cover" />
              </div>
            )}
            {second && (
              <div className="relative aspect-[340/400] overflow-hidden lg:aspect-auto lg:min-h-[578px] rounded-[22px]">
                <Image quality={90} src={second.src} alt={second.alt} fill sizes="(min-width:1024px) 900px, 100vw" className="object-cover" />
              </div>
            )}
          </div>

          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-5">
              <h2 className={cn("heading-lg tracking-[-0.96px]", dark ? "text-white" : "text-plum")}>{data.title}</h2>
              {data.description && (
                <p className={cn("font-figtree text-lg md:text-xl", dark ? "text-white" : "text-plum-soft")}>{data.description}</p>
              )}
            </div>
            <ContactForm tone={dark ? "dark" : "light"} />
          </div>
        </div>
      </div>
    </section>
  );
}
