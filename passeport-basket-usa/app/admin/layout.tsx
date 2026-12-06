import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { requireStaff } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Administration",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireStaff("/admin");
  return (
    <>
      <header className="border-border bg-muted/60 border-b">
        <Container className="flex h-14 items-center justify-between text-sm">
          <Link href="/admin" className="font-semibold">
            Back-office
          </Link>
          <span className="text-muted-foreground">
            {user.email} · {user.role}
          </span>
        </Container>
      </header>
      <main id="contenu" className="flex-1 py-10">
        <Container>{children}</Container>
      </main>
    </>
  );
}
