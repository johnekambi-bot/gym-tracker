import Link from "next/link";
import { Field, LegalPage } from "@/components/legal/legal-page";
import { company } from "@/config/company";
import { getCurrentBrand } from "@/lib/brand";
import { pageMetadata } from "@/lib/seo/metadata";

export const generateMetadata = () =>
  pageMetadata({ path: "/confidentialite", title: "Politique de confidentialité" });

const PROCESSING = [
  {
    purpose: "Compte membre et accès à la formation",
    basis: "Exécution du contrat",
    data: "E-mail, nom, profil du parent, progression",
    retention: "Durée de l'accès, puis 3 ans [À VÉRIFIER]",
  },
  {
    purpose: "Profil de l'enfant (plan personnalisé, calendrier)",
    basis: "Exécution du contrat ; collecte minimale via le compte du parent",
    data: "Prénom ou initiale, année de naissance, classe, sexe (calendrier), données sportives et scolaires indiquées par le parent",
    retention: "Durée de l'accès ; suppression possible à tout moment",
  },
  {
    purpose: "Quiz et rapport personnalisé",
    basis: "Consentement",
    data: "Réponses au quiz, e-mail",
    retention: "3 ans après le dernier contact [À VÉRIFIER]",
  },
  {
    purpose: "E-mails d'information et offres",
    basis: "Consentement (désinscription en un clic)",
    data: "E-mail, prénom, segments issus du quiz",
    retention: "3 ans après le dernier contact",
  },
  {
    purpose: "Paiement, facturation, comptabilité",
    basis: "Exécution du contrat ; obligation légale",
    data: "Identité, adresse de facturation, historique d'achat (aucune donnée de carte stockée chez nous)",
    retention: "10 ans pour les pièces comptables [À VÉRIFIER selon la juridiction]",
  },
  {
    purpose: "Assistant de questions-réponses",
    basis: "Exécution du contrat",
    data: "Questions posées, réponses, signalements",
    retention: "Durée de l'accès [À VÉRIFIER]",
  },
  {
    purpose: "Mesure d'audience sans cookie (Plausible)",
    basis: "Intérêt légitime",
    data: "Données agrégées, sans identifiant persistant",
    retention: "[À VÉRIFIER]",
  },
  {
    purpose: "Statistiques Google Analytics et mesure publicitaire Google Ads",
    basis: "Consentement",
    data: "Identifiants de cookies, pages vues, conversions",
    retention: "13 mois maximum pour les cookies ; choix renouvelé tous les 6 mois",
  },
  {
    purpose: "Registre des consentements (preuve)",
    basis: "Obligation légale (art. 7.1 RGPD)",
    data: "Identifiant aléatoire du choix, finalités, date, empreinte du navigateur",
    retention: "[À VÉRIFIER]",
  },
];

const PROCESSORS = [
  ["Supabase", "Base de données, authentification, stockage (UE)"],
  ["Vercel", "Hébergement du site"],
  ["Stripe", "Paiement, facturation"],
  ["Brevo", "E-mails et gestion des contacts"],
  ["Anthropic", "Assistant de questions-réponses (questions transmises sans données superflues)"],
  ["Plausible", "Mesure d'audience sans cookie"],
  ["Google", "Statistiques et publicité, uniquement avec votre consentement"],
];

export default async function ConfidentialitePage() {
  const brand = await getCurrentBrand();
  return (
    <LegalPage title="Politique de confidentialité" updated="06/12/2026">
      <p>
        Cette politique explique comment <Field value={company.legalName} />, responsable du
        traitement, utilise les données personnelles collectées sur {brand.domain}, conformément au
        règlement (UE) 2016/679 (RGPD) et à la loi Informatique et Libertés.
      </p>

      <h2>Traitements</h2>
      <table>
        <thead>
          <tr>
            <th>Finalité</th>
            <th>Base légale</th>
            <th>Données</th>
            <th>Conservation</th>
          </tr>
        </thead>
        <tbody>
          {PROCESSING.map((p) => (
            <tr key={p.purpose}>
              <td>{p.purpose}</td>
              <td>{p.basis}</td>
              <td>{p.data}</td>
              <td>{p.retention}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Données des mineurs</h2>
      <p>
        Le service s&apos;adresse aux parents. Les informations sur l&apos;enfant sont saisies par
        le parent dans son propre compte et limitées au strict nécessaire (pas de nom de famille,
        pas de photo, pas de coordonnées de l&apos;enfant). Un joueur mineur ne doit pas créer de
        compte seul. [À VÉRIFIER : âge du consentement numérique et parcours « joueur » du quiz]
      </p>

      <h2>Sous-traitants</h2>
      <ul>
        {PROCESSORS.map(([name, role]) => (
          <li key={name}>
            <strong>{name}</strong> : {role}
          </li>
        ))}
      </ul>

      <h2>Transferts hors de l&apos;Union européenne</h2>
      <p>
        Certains sous-traitants sont établis aux États-Unis. Les transferts sont encadrés par le
        cadre de protection des données UE–États-Unis (Data Privacy Framework) lorsque le
        sous-traitant y adhère, ou par les clauses contractuelles types de la Commission européenne.
        [À COMPLÉTER : vérifier le mécanisme de chaque sous-traitant]
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous disposez des droits d&apos;accès, de rectification, d&apos;effacement, de limitation,
        d&apos;opposition et de portabilité, ainsi que du droit de retirer votre consentement à tout
        moment. Depuis votre espace membre, vous pouvez exporter et supprimer vos données. Vous
        pouvez aussi écrire à <Field value={company.contactEmail} />. Vous pouvez introduire une
        réclamation auprès de la CNIL (www.cnil.fr).
      </p>

      <h2>Cookies</h2>
      <p>
        Voir la <Link href="/cookies">politique cookies</Link>.
      </p>
    </LegalPage>
  );
}
