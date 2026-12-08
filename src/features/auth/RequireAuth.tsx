"use client";

import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/context/AuthContext";

/**
 * Client-side gate for admin pages. This only controls what the UI shows —
 * the backend enforces auth on every API call.
 */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { status, reload } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") router.replace(ROUTES.admin.login);
  }, [status, router]);

  if (status === "authenticated") return <>{children}</>;

  if (status === "error") {
    return (
      <div className="grid min-h-dvh place-items-center px-4 text-center">
        <div className="flex flex-col items-center gap-4">
          <p className="font-display text-2xl text-ink">Can&apos;t reach the server</p>
          <p className="text-ink/70">The admin API isn&apos;t responding. Make sure the backend is running.</p>
          <Button onClick={() => void reload()}>Try again</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid min-h-dvh place-items-center" role="status" aria-label="Checking your session">
      <Loader2 className="size-8 animate-spin text-brand" />
    </div>
  );
}
