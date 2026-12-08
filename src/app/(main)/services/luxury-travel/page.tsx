import type { Metadata } from "next";
import { cmsMetadata } from "@/components/cms/CmsContent";
import { CmsPage } from "@/components/cms/CmsPage";

const PATH = "/services/luxury-travel";

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PATH, {
  title: "Luxury Travel",
  description:
    "Curated premium travel experiences — handpicked hotels, flights and charters, visas and destination experiences.",
});
}

export default function Page() {
  return <CmsPage path={PATH} />;
}
