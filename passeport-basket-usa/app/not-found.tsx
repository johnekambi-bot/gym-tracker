import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <main id="contenu" className="flex flex-1 items-center py-24">
      <Container className="max-w-xl text-center">
        <p className="font-heading text-primary text-6xl font-bold">404</p>
        <h1 className="mt-4 text-2xl font-bold">Cette page n&apos;existe pas</h1>
        <p className="text-muted-foreground mt-2">Elle a peut-être été déplacée ou supprimée.</p>
        <Button asChild className="mt-8">
          <Link href="/">Retour à l&apos;accueil</Link>
        </Button>
      </Container>
    </main>
  );
}
