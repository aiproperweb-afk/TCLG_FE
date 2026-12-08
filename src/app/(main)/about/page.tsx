import type { Metadata } from "next";
import { cmsMetadata } from "@/components/cms/CmsContent";
import { CmsPage } from "@/components/cms/CmsPage";

const PATH = "/about";

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PATH, {
  title: "About Us",
  description:
    "TCLG — a premier travel, event and sports management company of Eastern India with over a decade of experience.",
});
}

export default function Page() {
  return <CmsPage path={PATH} />;
}
