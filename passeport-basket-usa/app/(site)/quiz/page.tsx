import { Container } from "@/components/ui/container";
import { pageMetadata } from "@/lib/seo/metadata";

export const generateMetadata = () =>
  pageMetadata({ path: "/quiz", title: "Quiz : votre enfant peut-il jouer aux USA ?" });

/** Emplacement provisoire : le quiz est construit en phase 2. */
export default function QuizPage() {
  return (
    <Container size="prose" className="py-16">
      <h1 className="text-3xl font-bold">Votre enfant peut-il jouer aux USA ?</h1>
      <p className="text-muted-foreground mt-4">Le quiz sera bientôt disponible.</p>
    </Container>
  );
}
