import { AosInit } from "@/components/aos-init";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function PublicLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <AosInit />
      <SiteHeader />
      <main className="overflow-x-clip">{children}</main>
      <SiteFooter />
    </>
  );
}
