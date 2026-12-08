"use client";

import { CalendarClock, Mail, ShieldCheck, UserRound, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { SERVICE_LINKS } from "@/constants/navigation";
import { useAuth } from "@/context/AuthContext";
import { iconFor } from "@/lib/cms/icons";

const formatDate = (iso?: string) =>
  iso
    ? new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" }).format(new Date(iso))
    : "—";

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}

export function AdminOverview() {
  const { user } = useAuth();
  if (!user) return null;

  const details: { label: string; value: string; icon: LucideIcon }[] = [
    { label: "Name", value: user.name, icon: UserRound },
    { label: "Email", value: user.email, icon: Mail },
    { label: "Role", value: user.role.charAt(0).toUpperCase() + user.role.slice(1), icon: ShieldCheck },
    { label: "Last sign-in", value: formatDate(user.lastLoginAt), icon: CalendarClock },
  ];

  return (
    <div className="flex flex-col gap-8">
      <section>
        <p className="text-sm font-medium tracking-[0.15em] text-brand uppercase">Dashboard</p>
        <h1 className="mt-2 font-display text-3xl text-ink md:text-[42px]">
          {greeting()}, {user.name}
        </h1>
        <p className="mt-2 font-figtree text-lg text-ink/70">You&apos;re signed in to the TCLG admin panel.</p>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <section className="rounded-panel bg-white p-6 shadow-sm ring-1 ring-black/5 md:p-8">
          <h2 className="mb-5 font-display text-2xl text-ink">Your account</h2>
          <dl className="flex flex-col divide-y divide-black/5">
            {details.map(({ label, value, icon: Icon }) => (
              <div key={label} className="flex items-center gap-4 py-3.5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand/10 text-brand-dark">
                  <Icon className="size-[18px]" />
                </span>
                <div className="min-w-0">
                  <dt className="text-xs text-muted">{label}</dt>
                  <dd className="truncate font-medium text-ink">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </section>

        <section className="rounded-panel bg-white p-6 shadow-sm ring-1 ring-black/5 md:p-8">
          <h2 className="font-display text-2xl text-ink">Website sections</h2>
          <p className="mt-1 mb-5 text-sm text-ink/60">Quick links to the live pages. Content management tools will appear here.</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {SERVICE_LINKS.map(({ title: label, href, icon }) => {
              const Icon = iconFor(icon);
              return (
              <li key={href}>
                <Link
                  href={href}
                  target="_blank"
                  className="flex items-center gap-3 rounded-[10px] border border-black/5 p-3.5 transition-colors hover:border-brand/40 hover:bg-brand/5"
                >
                  <Icon className="size-5 shrink-0 text-brand" />
                  <span className="text-sm font-medium text-ink">{label}</span>
                </Link>
              </li>
              );
            })}
            {[
              { label: "Our Events", href: ROUTES.events },
              { label: "Contact page", href: ROUTES.contact },
            ].map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  target="_blank"
                  className="flex items-center gap-3 rounded-[10px] border border-black/5 p-3.5 transition-colors hover:border-brand/40 hover:bg-brand/5"
                >
                  <span className="size-5 shrink-0 rounded-full bg-brand/15" />
                  <span className="text-sm font-medium text-ink">{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
