import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LoginForm } from "@/features/auth/LoginForm";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = { title: "Sign in" };

export default function AdminLoginPage() {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1.1fr_1fr]">
      {/* Visual panel */}
      <aside className="relative isolate hidden overflow-hidden bg-night lg:flex lg:flex-col lg:justify-between lg:p-12">
        <Image
          src="/images/heroes/events.webp"
          alt=""
          fill
          priority
          sizes="55vw"
          className="-z-20 object-cover opacity-60"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/40 to-night/10" />
        <Link href={ROUTES.home} className="w-fit rounded-[7px] bg-white/95 px-3 py-2">
          <Image src="/images/brand/logo.webp" alt="TCLG — Events · Sports · Travel" width={239} height={119} className="h-11 w-auto" />
        </Link>
        <div className="max-w-[480px] text-white">
          <p className="mb-4 text-sm font-medium tracking-[0.2em] text-brand uppercase">Admin Console</p>
          <h2 className="font-display text-4xl leading-tight xl:text-5xl">
            Behind every flawless event is a well-run back office.
          </h2>
        </div>
      </aside>

      {/* Form panel */}
      <main className="flex flex-col px-6 py-8 sm:px-12">
        <div className="flex items-center justify-between">
          <Link href={ROUTES.home} className="lg:hidden">
            <Image src="/images/brand/logo.webp" alt="TCLG — Events · Sports · Travel" width={239} height={119} className="h-10 w-auto" />
          </Link>
          <Link
            href={ROUTES.home}
            className="ml-auto inline-flex items-center gap-1.5 text-sm text-ink/70 transition-colors hover:text-brand"
          >
            <ArrowLeft className="size-4" /> Back to website
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-12">
          <h1 className="font-display text-4xl text-ink md:text-[44px]">Welcome back</h1>
          <p className="mt-3 mb-10 font-figtree text-lg text-ink/70">Sign in to the TCLG admin panel.</p>
          <LoginForm />
        </div>

        <p className="text-center text-xs text-muted">Authorised personnel only. Activity may be logged.</p>
      </main>
    </div>
  );
}
