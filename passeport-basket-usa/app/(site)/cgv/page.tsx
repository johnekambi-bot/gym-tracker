import Link from "next/link";
import { Field, LegalPage } from "@/components/legal/legal-page";
import { company } from "@/config/company";
import { ACCESS, WITHDRAWAL_WAIVER_TEXT } from "@/config/site";
import { getCurrentBrand } from "@/lib/brand";
import { pageMetadata } from "@/lib/seo/metadata";

export const generateMetadata = () =>
  pageMetadata({ path: "/cgv", title: "Conditions générales de vente" });

export default async function CgvPage() {
  const brand = await getCurrentBrand();
  const access =
    ACCESS.contentAccess === "lifetime"
      ? "pendant toute la durée d'exploitation du service [À VÉRIFIER : formulation « à vie »]"
      : `pendant ${ACCESS.contentAccess} mois à compter de l'achat`;

  return (
    <LegalPage title="Conditions générales de vente" updated="06/12/2026">
      <h2>1. Objet et vendeur</h2>
      <p>
        Les présentes conditions régissent les ventes conclues sur le site {brand.domain} entre{" "}
        <Field value={company.legalName} /> (<Field value={company.address} />,{" "}
        {company.registrationLabel} <Field value={company.registrationNumber} />
        ), ci-après « le vendeur », et toute personne physique agissant en qualité de consommateur,
        ci-après « le client ».
      </p>

      <h2>2. Produits et services</h2>
      <ul>
        <li>
          <strong>Contenus numériques</strong> (formation en ligne, kits, modèles, outils) : fournis
          sans support matériel, accessibles dans l&apos;espace membre.
        </li>
        <li>
          <strong>Prestations de service</strong> (audit écrit du dossier, retour sur la vidéo,
          accompagnement) : réalisées par une personne, dans les délais indiqués sur la page de
          l&apos;offre. Elles relèvent d&apos;un régime distinct (articles 7 et 8).
        </li>
        <li>
          <strong>Abonnement</strong> (Club) : uniquement si le client l&apos;a expressément choisi,
          résiliable à tout moment depuis son compte.
        </li>
      </ul>
      <p>
        Aucun produit ou service ne garantit l&apos;obtention d&apos;une bourse, d&apos;une
        admission, d&apos;un visa ou d&apos;une place dans une équipe.
      </p>

      <h2>3. Accès et durée</h2>
      <p>
        L&apos;accès au contenu de la formation est ouvert {access}. Les mises à jour du contenu
        sont incluses pendant {ACCESS.updatesMonths} mois à compter de l&apos;achat. Les accès sont
        strictement personnels.
      </p>

      <h2>4. Prix et paiement</h2>
      <p>
        {company.vatNotice} Le paiement est réalisé par carte bancaire via Stripe. Lorsque le
        paiement en plusieurs fois est proposé, le nombre et le montant des échéances sont indiqués
        avant validation ; le défaut de paiement d&apos;une échéance peut entraîner la suspension de
        l&apos;accès jusqu&apos;à régularisation. [À VÉRIFIER]
      </p>

      <h2>5. Commande</h2>
      <p>
        La commande est conclue après validation du paiement. Une confirmation est envoyée par
        e-mail (support durable), avec la facture et, le cas échéant, la confirmation de
        l&apos;accord et du renoncement prévus à l&apos;article 6.
      </p>

      <h2>6. Droit de rétractation — contenus numériques</h2>
      <p>
        Le consommateur dispose en principe d&apos;un délai de 14 jours pour se rétracter (article
        L221-18 du Code de la consommation). Conformément à l&apos;article L221-28, 13° de ce code,
        ce droit ne peut pas être exercé pour un contenu numérique non fourni sur un support
        matériel dont l&apos;exécution a commencé après accord préalable exprès du consommateur et
        renoncement exprès à son droit de rétractation.
      </p>
      <p>
        Au moment du paiement, le client coche, s&apos;il le souhaite, la case suivante (non
        précochée) : « {WITHDRAWAL_WAIVER_TEXT} ». Cet accord est confirmé dans l&apos;e-mail de
        confirmation de commande. Sans cette case, l&apos;accès est ouvert à l&apos;issue du délai
        de rétractation. [À VÉRIFIER : choix du parcours si la case n&apos;est pas cochée]
      </p>

      <h2>7. Droit de rétractation — prestations de service</h2>
      <p>
        Pour l&apos;audit et les autres prestations, le délai de 14 jours court à compter de la
        conclusion du contrat. Si le client demande expressément que la prestation commence avant la
        fin de ce délai, il paie la part déjà exécutée en cas de rétractation ; il perd ce droit si
        la prestation a été entièrement exécutée avec son accord préalable exprès et sa
        reconnaissance de la perte du droit (article L221-28, 1°). [À VÉRIFIER]
      </p>

      <h2>8. Garantie « Dossier prêt » de {ACCESS.guaranteeDays} jours</h2>
      <p>
        En plus des droits légaux, le vendeur propose une garantie commerciale : si le client a
        suivi les modules 0 à 4 et estime ne pas disposer d&apos;un plan clair et d&apos;un dossier
        prêt, il peut demander le remboursement de la formation dans les {ACCESS.guaranteeDays}{" "}
        jours suivant l&apos;achat, en écrivant à <Field value={company.contactEmail} />. Le
        remboursement retire l&apos;accès. Cette garantie ne porte en aucun cas sur l&apos;obtention
        d&apos;une bourse ou d&apos;une admission. [À COMPLÉTER : modalités précises de
        vérification]
      </p>

      <h2>9. Garanties légales</h2>
      <p>
        Le client bénéficie de la garantie légale de conformité applicable aux contenus et services
        numériques (articles L224-25-12 et suivants du Code de la consommation). [À VÉRIFIER]
      </p>

      <h2>10. Données personnelles</h2>
      <p>
        Voir la <Link href="/confidentialite">politique de confidentialité</Link>.
      </p>

      <h2>11. Médiation de la consommation</h2>
      <p>
        En cas de litige non résolu avec le service client, le consommateur peut recourir
        gratuitement au médiateur : <Field value={company.mediator.name} />,{" "}
        <Field value={company.mediator.address} />, <Field value={company.mediator.website} />{" "}
        (articles L612-1 et suivants du Code de la consommation). La plateforme européenne de
        règlement en ligne des litiges (RLL) a été fermée en 2025 : ne plus y renvoyer. [À VÉRIFIER]
      </p>

      <h2>12. Loi applicable</h2>
      <p>
        Les présentes conditions sont soumises au {company.governingLaw}, sans préjudice des
        dispositions impératives plus protectrices de la loi du pays de résidence habituelle du
        consommateur.
      </p>
    </LegalPage>
  );
}
