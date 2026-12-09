import type { Metadata } from "next";
import { Suspense } from "react";
import { cmsMetadata } from "@/components/cms/CmsContent";
import { CmsPage } from "@/components/cms/CmsPage";
import { HomeHeroSkeleton } from "@/components/sections/home/HomeHeroSkeleton";

const PATH = "/";

export function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PATH, {});
}

export default function Page() {
  return (
    <Suspense fallback={<HomeHeroSkeleton />}>
      <CmsPage path={PATH} />
    </Suspense>
  );
}
