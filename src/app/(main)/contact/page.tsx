import type { Metadata } from "next";
import { cmsMetadata } from "@/components/cms/CmsContent";
import { CmsPage } from "@/components/cms/CmsPage";

const PATH = "/contact";

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PATH, {
  title: "Contact",
  description:
    "Get in touch with TCLG for events, sports hospitality and travel enquiries.",
});
}

export default function Page() {
  return <CmsPage path={PATH} />;
}
