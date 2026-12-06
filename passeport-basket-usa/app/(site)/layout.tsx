import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getCurrentBrand } from "@/lib/brand";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const brand = await getCurrentBrand();
  return (
    <>
      <SiteHeader brand={brand} />
      <main id="contenu" className="flex-1">
        {children}
      </main>
      <SiteFooter brand={brand} />
    </>
  );
}
