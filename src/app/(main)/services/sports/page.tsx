import type { Metadata } from "next";
import { cmsMetadata } from "@/components/cms/CmsContent";
import { CmsPage } from "@/components/cms/CmsPage";

const PATH = "/services/sports";

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PATH, {
  title: "TCLG Sport Company Profile",
  description:
    "Sports hospitality, match tickets, packages and football business across Asia with TCLG Sport.",
});
}

export default function Page() {
  return <CmsPage path={PATH} />;
}
