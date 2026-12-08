import type { Metadata } from "next";
import { cmsMetadata } from "@/components/cms/CmsContent";
import { CmsPage } from "@/components/cms/CmsPage";

const PATH = "/services/destination-wedding";

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PATH, {
  title: "Destination Wedding",
  description:
    "Destination weddings with in-house production in the City of Joy — stages, lighting, sound, photography and décor.",
});
}

export default function Page() {
  return <CmsPage path={PATH} />;
}
