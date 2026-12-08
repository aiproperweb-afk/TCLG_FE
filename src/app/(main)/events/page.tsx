import type { Metadata } from "next";
import { cmsMetadata } from "@/components/cms/CmsContent";
import { CmsPage } from "@/components/cms/CmsPage";

const PATH = "/events";

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PATH, {
  title: "Our Events",
  description:
    "A gallery of weddings, concerts, corporate events and sports hospitality delivered by TCLG.",
});
}

export default function Page() {
  return <CmsPage path={PATH} />;
}
