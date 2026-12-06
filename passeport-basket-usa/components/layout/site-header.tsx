import Link from "next/link";
import type { Brand } from "@/config/brands";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { BrandLogo } from "./brand-logo";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader({ brand }: { brand: Brand }) {
  return (
    <header className="border-border bg-background/90 sticky top-0 z-40 border-b backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <BrandLogo brand={brand} />
        <nav aria-label="Navigation principale" className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/connexion"
            className="hover:bg-muted hidden rounded-[var(--radius)] px-3 py-2 text-sm sm:inline-flex"
          >
            Espace membre
          </Link>
          <ThemeToggle />
          <Button asChild size="sm" variant="accent">
            <Link href="/quiz">Faire le quiz</Link>
          </Button>
        </nav>
      </Container>
    </header>
  );
}
