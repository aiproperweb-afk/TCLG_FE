import type { Metadata } from "next";
import { cmsMetadata } from "@/components/cms/CmsContent";
import { CmsPage } from "@/components/cms/CmsPage";

const PATH = "/services/corporate-events";

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PATH, {
  title: "Corporate Events",
  description:
    "Corporate events, conferences, product launches and award nights planned and executed end to end by TCLG.",
});
}

export default function Page() {
  return <CmsPage path={PATH} />;
}
