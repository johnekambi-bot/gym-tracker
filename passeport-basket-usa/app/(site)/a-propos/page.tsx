import { Container } from "@/components/ui/container";
import { expert, expertFeatures } from "@/config/expert";
import { getCurrentBrand } from "@/lib/brand";
import { pageMetadata } from "@/lib/seo/metadata";

export const generateMetadata = () => pageMetadata({ path: "/a-propos", title: "À propos" });

export default async function AProposPage() {
  const brand = await getCurrentBrand();
  const { showExpertBlock } = expertFeatures();
  return (
    <Container size="prose" className="py-12">
      <article className="prose-fr">
        <h1>À propos de {brand.name}</h1>
        <p>
          {brand.name} est un guide indépendant, en français, pour les parents qui envisagent un
          projet de basket et d&apos;études aux États-Unis. Notre parti pris : vous expliquer le
          système, vous donner les outils, et vous laisser décider et contacter vous-même les
          coachs, sans intermédiaire.
        </p>
        <p>[À COMPLÉTER : histoire du projet, rédigée par le propriétaire]</p>
        {showExpertBlock && (
          <>
            <h2>Notre expert</h2>
            <p>
              <strong>{expert.name}</strong>, {expert.title}
            </p>
            <p>{expert.bio}</p>
          </>
        )}
        <h2>Nos engagements</h2>
        <ul>
          <li>
            Chaque règle citée renvoie à une source officielle et porte une date de vérification.
          </li>
          <li>Aucune promesse de bourse ni d&apos;admission.</li>
          <li>Aucun témoignage inventé : seuls des témoignages réels et autorisés sont publiés.</li>
        </ul>
      </article>
    </Container>
  );
}
