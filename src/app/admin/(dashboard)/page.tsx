import type { Metadata } from "next";
import { AdminOverview } from "@/features/auth/AdminOverview";

export const metadata: Metadata = { title: "Dashboard" };

export default function AdminDashboardPage() {
  return <AdminOverview />;
}
