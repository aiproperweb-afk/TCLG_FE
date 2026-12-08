"use client";

import { ExternalLink, Loader2, LogOut } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Dashboard", href: ROUTES.admin.dashboard },
  { label: "Pages", href: ROUTES.admin.pages },
  { label: "Media", href: ROUTES.admin.media },
];
import { useAuth } from "@/context/AuthContext";

export function AdminHeader() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [signingOut, setSigningOut] = useState(false);

  const handleLogout = async () => {
    setSigningOut(true);
    await logout();
    router.replace(ROUTES.admin.login);
  };

  const initials = (user?.name ?? "A")
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 border-b border-black/5 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1296px] items-center gap-4 px-4 md:px-6">
        <Link href={ROUTES.admin.dashboard} className="flex items-center gap-3">
          <Image src="/images/brand/logo.webp" alt="TCLG" width={239} height={119} className="h-9 w-auto" />
          <span className="hidden rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold tracking-wide text-brand-dark uppercase sm:inline">
            Admin
          </span>
        </Link>

        <nav aria-label="Admin" className="flex items-center gap-1">
          {NAV.map(({ label, href }) => {
            const active = href === ROUTES.admin.dashboard ? pathname === href : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-[7px] px-3 py-2 text-sm font-medium transition-colors",
                  active ? "bg-brand/10 text-brand-dark" : "text-ink/70 hover:bg-black/5 hover:text-ink",
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-4">
          <Link
            href={ROUTES.home}
            target="_blank"
            className="hidden items-center gap-1.5 text-sm text-ink/70 hover:text-brand sm:inline-flex"
          >
            View site <ExternalLink className="size-3.5" />
          </Link>
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-full bg-plum text-sm font-semibold text-white" aria-hidden>
              {initials}
            </span>
            <span className="hidden flex-col leading-tight md:flex">
              <span className="text-sm font-medium text-ink">{user?.name}</span>
              <span className="text-xs text-muted">{user?.email}</span>
            </span>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={signingOut}
            className="inline-flex items-center gap-1.5 rounded-[7px] border border-black/10 px-3 py-2 text-sm font-medium text-ink transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:opacity-60"
          >
            {signingOut ? <Loader2 className="size-4 animate-spin" /> : <LogOut className="size-4" />}
            <span className="hidden sm:inline">Sign out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
