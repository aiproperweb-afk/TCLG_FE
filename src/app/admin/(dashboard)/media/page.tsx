import type { Metadata } from "next";
import { MediaPage } from "@/features/admin/MediaPage";

export const metadata: Metadata = { title: "Media" };

export default function Page() {
  return <MediaPage />;
}
