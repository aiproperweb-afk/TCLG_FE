import type { Metadata } from "next";
import { EditorLoader } from "@/features/admin/EditorLoader";

export const metadata: Metadata = { title: "Edit page" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <EditorLoader id={id} />;
}
