import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ConsentBanner } from "@/components/consent/consent-banner";
import { ConsentProvider } from "@/components/consent/consent-provider";
import { TrackingScripts } from "@/components/consent/tracking-scripts";
import { brandUrl, getCurrentBrand } from "@/lib/brand";
import { brandThemeCss, THEME_INIT_SCRIPT } from "@/lib/theme";

export async function generateMetadata(): Promise<Metadata> {
  const brand = await getCurrentBrand();
  const other: Record<string, string> = {};
  if (brand.seo.bingSiteVerification) other["msvalidate.01"] = brand.seo.bingSiteVerification;
  return {
    metadataBase: new URL(brandUrl(brand)),
    title: { default: `${brand.name} — ${brand.tagline}`, template: `%s | ${brand.name}` },
    description: brand.description,
    applicationName: brand.name,
    verification: {
      google: brand.seo.googleSiteVerification,
      other,
    },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111318" },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const brand = await getCurrentBrand();

  return (
    <html lang="fr-FR" suppressHydrationWarning data-brand={brand.id}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <style dangerouslySetInnerHTML={{ __html: brandThemeCss(brand) }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#contenu"
          className="focus:bg-background sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:p-3"
        >
          Aller au contenu
        </a>
        <ConsentProvider>
          {children}
          <ConsentBanner />
          <TrackingScripts
            plausibleDomain={brand.tracking.plausibleDomain}
            plausibleScriptSrc={
              process.env.PLAUSIBLE_SCRIPT_SRC ?? "https://plausible.io/js/script.js"
            }
            googleAdsId={brand.tracking.googleAdsId}
            ga4Id={brand.tracking.ga4Id}
          />
        </ConsentProvider>
      </body>
    </html>
  );
}
