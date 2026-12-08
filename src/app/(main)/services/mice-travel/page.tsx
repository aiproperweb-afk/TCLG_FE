import type { Metadata } from "next";
import { cmsMetadata } from "@/components/cms/CmsContent";
import { CmsPage } from "@/components/cms/CmsPage";

const PATH = "/services/mice-travel";

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PATH, {
  title: "MICE Travel",
  description:
    "End-to-end management of meetings, incentives, conferences and exhibitions across India and abroad.",
});
}

export default function Page() {
  return <CmsPage path={PATH} />;
}
