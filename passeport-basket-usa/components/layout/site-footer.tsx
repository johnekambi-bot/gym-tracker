import Link from "next/link";
import type { Brand } from "@/config/brands";
import { ManageCookiesButton } from "@/components/consent/consent-banner";
import { Container } from "@/components/ui/container";
import { LEGAL_DISCLAIMER, LEGAL_LINKS } from "@/config/site";

export function SiteFooter({ brand }: { brand: Brand }) {
  return (
    <footer className="border-border bg-muted/50 mt-20 border-t py-10 text-sm">
      <Container className="space-y-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:justify-between">
          <div className="max-w-sm">
            <p className="font-heading text-base font-semibold">{brand.name}</p>
            <p className="text-muted-foreground mt-2">{brand.tagline}</p>
          </div>
          <nav aria-label="Liens du site" className="grid grid-cols-2 gap-x-8 gap-y-2">
            <Link href="/a-propos" className="hover:underline">
              À propos
            </Link>
            <Link href="/contact" className="hover:underline">
              Contact
            </Link>
            {LEGAL_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="hover:underline">
                {l.label}
              </Link>
            ))}
            <ManageCookiesButton className="text-left hover:underline" />
          </nav>
        </div>
        <p className="border-border text-muted-foreground border-t pt-6 text-xs">
          {LEGAL_DISCLAIMER}
        </p>
        <p className="text-muted-foreground text-xs">
          © {new Date().getFullYear()} {brand.name}
        </p>
      </Container>
    </footer>
  );
}
