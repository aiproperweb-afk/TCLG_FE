import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PublishedDocument } from "@/components/cms/PublishedDocument";
import { fetchPublishedPage } from "@/services/cms-public.service";

type Props = { params: Promise<{ slug: string[] }> };

/** Pages created in the CMS. Only published content is ever shown. */
const pathOf = (slug: string[]) => `/${slug.map((part) => decodeURIComponent(part)).join("/")}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await fetchPublishedPage(pathOf((await params).slug));
  if (!page) return {};
  const { title, description } = (page.data.root.props ?? {}) as { title?: string; description?: string };
  return { title: title || page.title, ...(description ? { description } : {}) };
}

export default async function CustomPage({ params }: Props) {
  const page = await fetchPublishedPage(pathOf((await params).slug));
  if (!page) notFound();
  return <PublishedDocument data={page.data} />;
}
