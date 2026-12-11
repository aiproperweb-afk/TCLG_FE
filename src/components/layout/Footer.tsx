import Link from "next/link";
import { footerContent, type FooterContent } from "@/content/layout/footer.content";
import { ButtonLink } from "@/components/ui/Button";

const websiteHref = (site: string) => (/^https?:\/\//.test(site) ? site : `https://${site}`);

export function Footer({ content = footerContent }: { content?: FooterContent }) {
  const year = new Date().getFullYear();
  const c = content;
  return (
    <footer className="bg-gradient-to-b from-charcoal to-[#0c0c0c] text-white">
      <div className="mx-auto max-w-[1282px] px-4 pt-14 md:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_1.3fr_1.2fr] lg:gap-12">
          <div className="flex flex-col items-start gap-[18px]">
            <p className="max-w-[300px] font-display text-[26px] leading-tight md:text-[29px]">
              {c.tagline}
            </p>
            {c.cta.label && (
              <ButtonLink href={c.cta.href || "#"} size="sm">
                {c.cta.label}
              </ButtonLink>
            )}
          </div>

          <FooterCol title={c.linksTitle}>
            <ul className="flex flex-col gap-3">
              {c.links.map((l, i) => (
                <li key={i}>
                  <Link href={l.href} className="transition-colors hover:text-brand">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterCol>

          <FooterCol title={c.addressTitle}>
            <address className="flex flex-col gap-3.5 not-italic">
              {c.addresses.map((a, i) => (
                <p key={i}>{a}</p>
              ))}
            </address>
          </FooterCol>

          <FooterCol title={c.contactTitle}>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a href={`mailto:${c.email}`} className="hover:text-brand">
                  {c.email}
                </a>
              </li>
              <li>
                <a href={websiteHref(c.website)} className="hover:text-brand" target="_blank" rel="noreferrer">
                  {c.website}
                </a>
              </li>
              <li>
                {c.phones.map((p, i) => (
                  <span key={i}>
                    {i > 0 && " / "}
                    <a href={`tel:${p.replace(/[^+\d]/g, "")}`} className="whitespace-nowrap hover:text-brand">
                      {p}
                    </a>
                  </span>
                ))}
              </li>
            </ul>
          </FooterCol>
        </div>
      </div>

      <div className="mt-12 border-t border-white/15">
        <div className="mx-auto max-w-[1282px] px-4 py-8 md:px-6">
          <p className="mb-4 font-display text-xl">{c.disclaimerTitle}</p>
          <p className="text-sm text-white/80 md:text-base">{c.disclaimer}</p>
        </div>
      </div>

      <div className="border-t border-white/15">
        <p className="mx-auto max-w-[1282px] px-4 py-5 text-center text-base md:text-lg">
          {c.copyright.replace("{year}", String(year))}
        </p>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <p className="font-display text-xl">{title}</p>
      <div className="text-base text-white/80">{children}</div>
    </div>
  );
}
