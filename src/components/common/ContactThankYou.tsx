import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { ROUTES } from "@/constants/routes";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import type { ContactFormValues } from "@/schemas/contact.schema";

type Props = {
  values: ContactFormValues;
  tone?: "dark" | "light";
  onReset?: () => void;
};

/** Shown in place of the enquiry form after a successful submission. */
export function ContactThankYou({ values, tone = "light", onReset }: Props) {
  const dark = tone === "dark";
  const rows = [
    ["Service", values.service],
    ["Name", values.name],
    ["Email", values.email],
    ["Phone", `+91 ${values.phone}`],
  ];

  return (
    <div role="status" aria-live="polite" className="flex flex-col gap-7">
      <div className="flex flex-col items-center gap-4 rounded-[14px] bg-[#4b0f66] bg-[radial-gradient(ellipse_at_top,#6a1b8f_0%,#3d0a55_100%)] px-6 py-8 text-center text-white">
        <span className="grid size-14 place-items-center rounded-full bg-brand shadow-lg">
          <Check className="size-7" strokeWidth={3} aria-hidden="true" />
        </span>
        <h3 className="font-display text-3xl leading-tight md:text-4xl">Thank You for Contacting Us</h3>
        <p className="text-sm text-white/85 md:text-base">Your message has reached the TCLG team.</p>
      </div>

      <div className={cn("flex flex-col gap-3 text-[15px]", dark ? "text-white" : "text-ink")}>
        <p>
          <strong>Dear {values.name.split(" ")[0]},</strong>
        </p>
        <p className={dark ? "text-white/80" : "text-ink/75"}>
          Thank you for reaching out to {siteConfig.fullName}. We&apos;ve received your enquiry, and one of our
          specialists will get back to you shortly to understand your requirements in detail.
        </p>
      </div>

      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 rounded-[8px] border-l-4 border-brand bg-white/90 px-5 py-4 text-sm text-ink">
        {rows.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="font-medium text-ink/60">{k}</dt>
            <dd className="font-bold break-words">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col items-center gap-4 text-center">
        <ButtonLink href={ROUTES.services.corporateEvents} className="w-full sm:w-auto">
          Explore Our Services
        </ButtonLink>
        <p className={cn("text-sm", dark ? "text-white/80" : "text-ink/70")}>
          Need urgent assistance? Call us at{" "}
          <a href={`tel:${siteConfig.inquiryPhone.replace(/[^+\d]/g, "")}`} className="font-bold text-brand">
            {siteConfig.inquiryPhone}
          </a>
        </p>
        {onReset && (
          <button type="button" onClick={onReset} className={cn("text-sm underline", dark ? "text-white/80" : "text-ink/70")}>
            Send another enquiry
          </button>
        )}
      </div>
    </div>
  );
}
