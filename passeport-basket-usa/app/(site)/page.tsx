import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { expert, expertFeatures } from "@/config/expert";
import { METHOD_STEPS } from "@/config/method";
import { getCurrentBrand } from "@/lib/brand";
import { pageMetadata } from "@/lib/seo/metadata";

export const generateMetadata = () => pageMetadata({ path: "/" });

export default async function HomePage() {
  const brand = await getCurrentBrand();
  const features = expertFeatures();

  return (
    <>
      <section className="py-16 sm:py-24">
        <Container className="max-w-3xl text-center">
          <Badge>Pour les parents de joueuses et joueurs de 12 à 19 ans</Badge>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">{brand.tagline}</h1>
          <p className="text-muted-foreground mt-6 text-lg">{brand.description}</p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button asChild size="lg" variant="accent">
              <Link href="/quiz">Votre enfant peut-il jouer aux USA ? Faites le quiz</Link>
            </Button>
          </div>
          <p className="text-muted-foreground mt-3 text-sm">
            12 questions, moins de 3 minutes, rapport personnalisé gratuit.
          </p>
        </Container>
      </section>

      <section aria-labelledby="methode" className="bg-muted/60 py-16">
        <Container>
          <h2 id="methode" className="text-center text-3xl font-bold">
            La méthode en 5 étapes
          </h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {METHOD_STEPS.map((step, i) => (
              <li key={step.title}>
                <Card className="h-full">
                  <span className="font-heading text-primary text-3xl font-bold">{i + 1}</span>
                  <CardTitle className="mt-2 text-lg">{step.title}</CardTitle>
                  <CardDescription>{step.text}</CardDescription>
                </Card>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {features.showExpertBlock && (
        <section aria-labelledby="expert" className="py-16">
          <Container className="max-w-3xl">
            <h2 id="expert" className="text-2xl font-bold">
              {expert.validationBadge}
            </h2>
            <p className="mt-4">
              <strong>{expert.name}</strong>, {expert.title}
            </p>
            <p className="text-muted-foreground mt-2">{expert.bio}</p>
          </Container>
        </section>
      )}

      <section className="py-16">
        <Container className="max-w-3xl text-center">
          <h2 className="text-3xl font-bold">Commencez par un diagnostic honnête</h2>
          <p className="text-muted-foreground mt-4">
            Le quiz calcule un score de préparation, vos trois priorités et les dates clés pour
            votre enfant. Il signale aussi les situations à risque, comme un contrat en centre de
            formation. Aucune bourse ni admission n&apos;est garantie : nous vous aidons à décider
            en connaissance de cause.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/quiz">Faire le quiz gratuit</Link>
          </Button>
        </Container>
      </section>
    </>
  );
}
