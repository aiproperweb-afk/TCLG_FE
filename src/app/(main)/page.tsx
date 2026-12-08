import type { Metadata } from "next";
import { cmsMetadata } from "@/components/cms/CmsContent";
import { CmsPage } from "@/components/cms/CmsPage";

const PATH = "/";

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PATH, {});
}

export default function Page() {
  return <CmsPage path={PATH} />;
}
