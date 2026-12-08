import { CmsContent } from "@/components/cms/CmsContent";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* The wrapper keeps the header sticky whatever blocks the CMS places around it. */}
      <div className="sticky top-0 z-50">
        <CmsContent path="/_global/header" fallback={<Navbar />} />
      </div>
      <main id="main">{children}</main>
      <CmsContent path="/_global/footer" fallback={<Footer />} />
    </>
  );
}
