import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/layout/brand-logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Container } from "@/components/ui/container";
import { requireUser } from "@/lib/auth";
import { getCurrentBrand } from "@/lib/brand";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function MemberLayout({ children }: { children: React.ReactNode }) {
  const [brand, user] = await Promise.all([getCurrentBrand(), requireUser("/app")]);
  return (
    <>
      <header className="border-border border-b">
        <Container className="flex h-16 items-center justify-between gap-4">
          <BrandLogo brand={brand} />
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground hidden sm:inline">{user.email}</span>
            {(user.role === "admin" || user.role === "expert") && (
              <Link href="/admin" className="hover:bg-muted rounded-[var(--radius)] px-3 py-2">
                Admin
              </Link>
            )}
            <ThemeToggle />
            <form action="/auth/deconnexion" method="post">
              <button type="submit" className="hover:bg-muted rounded-[var(--radius)] px-3 py-2">
                Se déconnecter
              </button>
            </form>
          </div>
        </Container>
      </header>
      <main id="contenu" className="flex-1 py-10">
        <Container>{children}</Container>
      </main>
    </>
  );
}
