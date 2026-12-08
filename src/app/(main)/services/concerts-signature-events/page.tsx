import type { Metadata } from "next";
import { cmsMetadata } from "@/components/cms/CmsContent";
import { CmsPage } from "@/components/cms/CmsPage";

const PATH = "/services/concerts-signature-events";

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PATH, {
  title: "Concerts & Signature Events",
  description:
    "Concert and exhibition services — planning, venues, stage and booth design, and artist management.",
});
}

export default function Page() {
  return <CmsPage path={PATH} />;
}
