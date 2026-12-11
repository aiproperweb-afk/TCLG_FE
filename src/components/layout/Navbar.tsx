"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { headerContent, type HeaderContent } from "@/content/layout/header.content";
import { ROUTES } from "@/constants/routes";
import { iconFor } from "@/lib/cms/icons";
import { cn } from "@/lib/utils";

const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, "")}`;

export function Navbar({ content = headerContent }: { content?: HeaderContent }) {
  const { links, services, inquiry } = content;
  const [first, ...rest] = links;
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close menus on route change
  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  // While the phone menu is open only the menu scrolls, not the page behind it.
  useEffect(() => {
    if (!mobileOpen) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    // Widening to a laptop layout hides the menu, so release the page too.
    const wide = matchMedia("(min-width: 1024px)");
    const close = () => wide.matches && setMobileOpen(false);
    wide.addEventListener("change", close);
    return () => {
      root.style.overflow = "";
      wide.removeEventListener("change", close);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const closeMega = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 120);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const servicesActive = pathname.startsWith("/services");

  return (
    <header className="sticky top-0 z-50 bg-white drop-shadow-[0_0_1px_rgba(0,0,0,0.2)]">
      <div className="mx-auto flex h-[75px] max-w-[1248px] items-center justify-between px-4 md:px-6">
        <Link href={ROUTES.home} aria-label={`${siteConfig.name} home`} className="shrink-0">
          <Image
            src={content.logo.src}
            alt={content.logo.alt}
            width={239}
            height={119}
            priority
            className="h-[50px] w-auto object-contain"
          />
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-5 font-figtree text-base font-medium tracking-[0.24px] text-ink">
            {first && (
              <li>
                <NavLink href={first.href} active={isActive(first.href)}>
                  {first.label}
                </NavLink>
              </li>
            )}
            {/* Full header height so the pointer never crosses a gap; not `relative`, so the menu centres on the header. */}
            <li className="flex h-[75px] items-center" onMouseEnter={openMega} onMouseLeave={closeMega}>
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-haspopup="true"
                onClick={() => setMegaOpen((o) => !o)}
                className={cn(
                  "flex items-center gap-1.5 border-b-2 border-transparent px-1 py-2.5 transition-colors hover:text-brand",
                  servicesActive && "border-brand text-brand",
                )}
              >
                {content.servicesLabel}
                <ChevronDown className={cn("size-3.5 transition-transform", megaOpen && "rotate-180")} />
              </button>
              <MegaMenu content={content} open={megaOpen} onNavigate={() => setMegaOpen(false)} />
            </li>
            {rest.map((l) => (
              <li key={l.href}>
                <NavLink href={l.href} active={isActive(l.href)}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={telHref(inquiry.phone)}
          className="hidden items-center gap-2 rounded-[7px] px-4 py-3 lg:flex"
        >
          <Image src="/icons/phone-call.svg" alt="" width={28} height={28} />
          <span className="flex flex-col border-l border-[#ddd8d8] pl-2 font-figtree tracking-[0.24px]">
            <span className="text-sm font-medium text-ink">{inquiry.label}</span>
            <span className="text-base font-bold text-brand">{inquiry.phone}</span>
          </span>
        </a>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-md text-ink lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* Mobile nav */}
      <div
        className={cn(
          "overflow-hidden border-t border-black/5 bg-white transition-[max-height] duration-300 lg:hidden",
          mobileOpen ? "max-h-[calc(100dvh-75px)] overflow-y-auto overscroll-contain" : "max-h-0",
        )}
      >
        <ul className="flex flex-col px-4 py-3 font-figtree text-base font-medium text-ink">
          {first && (
            <li>
              <Link href={first.href} className="block py-3">
                {first.label}
              </Link>
            </li>
          )}
          <li>
            <button
              type="button"
              className="flex w-full items-center justify-between py-3"
              aria-expanded={mobileServicesOpen}
              onClick={() => setMobileServicesOpen((o) => !o)}
            >
              {content.servicesLabel}
              <ChevronDown className={cn("size-4 transition-transform", mobileServicesOpen && "rotate-180")} />
            </button>
            {mobileServicesOpen && (
              <ul className="mb-2 flex flex-col gap-1 border-l-2 border-brand/30 pl-4">
                {services.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className="block py-2 text-[15px] text-ink/80">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
          {rest.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="block py-3">
                {l.label}
              </Link>
            </li>
          ))}
          {content.menuCta.label && !links.some((l) => l.href === content.menuCta.href) && (
            <li>
              <Link href={content.menuCta.href} className="block py-3">
                {content.menuCta.label}
              </Link>
            </li>
          )}
          <li className="mt-2 border-t border-black/5 pt-4">
            <a href={telHref(inquiry.phone)} className="flex items-center gap-2">
              <Image src="/icons/phone-call.svg" alt="" width={24} height={24} />
              <span className="font-bold text-brand">{inquiry.phone}</span>
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

function NavLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "block border-b-2 border-transparent px-1 py-2.5 transition-colors hover:text-brand",
        active && "border-brand text-brand",
      )}
    >
      {children}
    </Link>
  );
}

function MegaMenu({ content, open, onNavigate }: { content: HeaderContent; open: boolean; onNavigate: () => void }) {
  return (
    <div
      className={cn(
        "absolute top-full left-1/2 w-[min(1159px,calc(100vw-48px))] -translate-x-1/2 pt-3 transition-all duration-200",
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
      )}
    >
      <div className="grid grid-cols-[1fr_auto] gap-6 rounded-b-2xl border border-[#e4e4f6] bg-white p-8 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.25)]">
        <div>
          <p className="mb-4 font-display text-xl text-plum">{content.servicesLabel}</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-4 xl:gap-x-16">
            {content.services.map(({ title, description, href, icon }, i) => {
              const Icon = iconFor(icon);
              return (
              <li key={href} className={open ? "mega-item" : undefined} style={{ "--i": `${i * 50}ms` } as React.CSSProperties}>
                <Link
                  href={href}
                  onClick={onNavigate}
                  className="group flex items-start gap-2 rounded-xl px-2 py-4 transition-colors hover:bg-[#f6f6f6]"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#eaeaf0] bg-white">
                    <Icon className="size-6 text-ink" />
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="font-display text-lg text-[#2f2f2f] group-hover:text-brand">{title}</span>
                    <span className="font-sans text-[13px] leading-[17px] font-normal tracking-normal text-[#4f4f4f]">
                      {description}
                    </span>
                  </span>
                </Link>
              </li>
              );
            })}
          </ul>
        </div>
        <div className="flex w-[300px] flex-col gap-5 border-l border-black/10 pl-6 xl:w-[345px]">
          <div className="relative aspect-[300/201] overflow-hidden rounded-xl">
            <Image quality={90} src={content.menuImage.src} alt={content.menuImage.alt} fill sizes="300px" className="object-cover" />
          </div>
          <Link
            href={content.menuCta.href}
            onClick={onNavigate}
            className="inline-flex items-center gap-1 font-figtree text-base font-medium text-brand hover:underline"
          >
            {content.menuCta.label} <ChevronRight className="size-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
