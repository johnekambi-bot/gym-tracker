import { Field } from "@/components/legal/legal-page";
import { Container } from "@/components/ui/container";
import { company } from "@/config/company";
import { pageMetadata } from "@/lib/seo/metadata";

export const generateMetadata = () => pageMetadata({ path: "/contact", title: "Contact" });

export default function ContactPage() {
  return (
    <Container size="prose" className="py-12">
      <article className="prose-fr">
        <h1>Contact</h1>
        <p>
          Pour toute question sur la formation, votre commande ou vos données, écrivez-nous à{" "}
          <Field value={company.contactEmail} />. Nous répondons sous 72 heures ouvrées.
        </p>
        <p>
          Nous ne donnons pas d&apos;avis juridique, fiscal ou en immigration sur un cas individuel
          : pour ces questions, adressez-vous au NCAA Eligibility Center, à un avocat en immigration
          ou à un fiscaliste.
        </p>
      </article>
    </Container>
  );
}
