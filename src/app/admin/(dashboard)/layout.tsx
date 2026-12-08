import { AdminHeader } from "@/features/auth/AdminHeader";
import { RequireAuth } from "@/features/auth/RequireAuth";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth>
      <div className="min-h-dvh bg-mist">
        <AdminHeader />
        <main className="mx-auto max-w-[1296px] px-4 py-8 md:px-6 md:py-12">{children}</main>
      </div>
    </RequireAuth>
  );
}
