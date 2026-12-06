import { Field, LegalPage } from "@/components/legal/legal-page";
import { company } from "@/config/company";
import { getCurrentBrand } from "@/lib/brand";
import { pageMetadata } from "@/lib/seo/metadata";

export const generateMetadata = () =>
  pageMetadata({ path: "/mentions-legales", title: "Mentions légales" });

export default async function MentionsLegalesPage() {
  const brand = await getCurrentBrand();
  return (
    <LegalPage title="Mentions légales" updated="06/12/2026">
      <p>
        Le site {brand.domain} (« {brand.name} ») est édité conformément à l&apos;article 6 de la
        loi n° 2004-575 du 21 juin 2004 pour la confiance dans l&apos;économie numérique (LCEN). [À
        VÉRIFIER si la société est établie hors de France]
      </p>

      <h2>Éditeur</h2>
      <ul>
        <li>
          Raison sociale : <Field value={company.legalName} />
        </li>
        <li>
          Forme juridique : <Field value={company.legalForm} /> — capital social :{" "}
          <Field value={company.shareCapital} />
        </li>
        <li>
          {company.registrationLabel} : <Field value={company.registrationNumber} />
        </li>
        <li>
          Siège social : <Field value={company.address} />
        </li>
        <li>
          {company.vatLabel} : <Field value={company.vatNumber} />
        </li>
        <li>
          Contact : <Field value={company.contactEmail} />
        </li>
        <li>
          Directeur de la publication : <Field value={company.publicationDirector} />
        </li>
      </ul>

      <h2>Hébergement</h2>
      <p>
        {company.host.name}, <Field value={company.host.address} /> —{" "}
        <a href={company.host.website}>{company.host.website}</a>. Les données des membres sont
        hébergées par Supabase dans l&apos;Union européenne [À COMPLÉTER : région exacte].
      </p>

      <h2>Indépendance</h2>
      <p>
        {brand.name} n&apos;est affilié ni à la NCAA, ni à la NAIA, ni à la NJCAA, ni à la FFBB.
        NCAA est une marque de la National Collegiate Athletic Association. Les noms d&apos;écoles,
        de ligues et d&apos;organismes cités le sont à titre d&apos;information.
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Les textes, outils, schémas et supports de formation sont protégés par le droit
        d&apos;auteur. Toute reproduction ou diffusion sans autorisation écrite est interdite,
        notamment le partage des accès à l&apos;espace membre.
      </p>

      <h2>Responsabilité</h2>
      <p>
        Les contenus sont fournis à titre d&apos;information générale. Ils ne constituent pas un
        conseil juridique, fiscal ou en immigration et ne garantissent ni bourse ni admission. Les
        règles des organismes sportifs et universitaires changent souvent : chaque leçon indique sa
        date de dernière vérification et ses sources officielles.
      </p>
    </LegalPage>
  );
}
