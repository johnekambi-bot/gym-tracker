import Link from "next/link";
import { Field, LegalPage } from "@/components/legal/legal-page";
import { company } from "@/config/company";
import { pageMetadata } from "@/lib/seo/metadata";

export const generateMetadata = () =>
  pageMetadata({ path: "/retractation", title: "Droit de rétractation" });

export default function RetractationPage() {
  return (
    <LegalPage title="Droit de rétractation" updated="06/12/2026">
      <p>
        Vous disposez en principe de 14 jours pour vous rétracter d&apos;un achat à distance, sans
        avoir à vous justifier. Les exceptions applicables aux contenus numériques et aux
        prestations exécutées sont détaillées dans nos <Link href="/cgv">CGV</Link> (articles 6 et
        7).
      </p>
      <p>
        Pour exercer ce droit, envoyez une déclaration claire à{" "}
        <Field value={company.contactEmail} /> ou utilisez le formulaire ci-dessous. Le
        remboursement intervient au plus tard 14 jours après réception de votre demande, par le même
        moyen de paiement.
      </p>

      <h2>Formulaire de rétractation</h2>
      <p className="text-muted-foreground text-sm">
        (Veuillez compléter et renvoyer le présent formulaire uniquement si vous souhaitez vous
        rétracter du contrat.)
      </p>
      <div className="border-border rounded-[var(--radius)] border p-4">
        <p>
          À l&apos;attention de <Field value={company.legalName} />,{" "}
          <Field value={company.address} />, <Field value={company.contactEmail} /> :
        </p>
        <p>
          Je/Nous (*) vous notifie/notifions (*) par la présente ma/notre (*) rétractation du
          contrat portant sur la fourniture du contenu numérique (*) / pour la prestation de
          services (*) ci-dessous :
        </p>
        <ul>
          <li>Commandé le (*) :</li>
          <li>Nom du (des) consommateur(s) :</li>
          <li>Adresse du (des) consommateur(s) :</li>
          <li>
            Signature du (des) consommateur(s) (uniquement en cas de notification sur papier) :
          </li>
          <li>Date :</li>
        </ul>
        <p className="text-sm">(*) Rayez la mention inutile.</p>
      </div>
    </LegalPage>
  );
}
