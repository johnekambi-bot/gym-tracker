import { ManageCookiesButton } from "@/components/consent/consent-banner";
import { LegalPage } from "@/components/legal/legal-page";
import { CONSENT_COOKIE } from "@/lib/consent/consent";
import { pageMetadata } from "@/lib/seo/metadata";

export const generateMetadata = () =>
  pageMetadata({ path: "/cookies", title: "Politique cookies" });

export default function CookiesPage() {
  return (
    <LegalPage title="Politique cookies" updated="06/12/2026">
      <p>
        Nous appliquons les lignes directrices de la CNIL : aucun cookie soumis à consentement
        n&apos;est déposé avant votre accord, et refuser est aussi simple qu&apos;accepter. Votre
        choix est conservé 6 mois, puis redemandé.
      </p>
      <p>
        <ManageCookiesButton className="text-primary font-medium underline underline-offset-2" />
      </p>

      <h2>Cookies et traceurs utilisés</h2>
      <table>
        <thead>
          <tr>
            <th>Nom / service</th>
            <th>Finalité</th>
            <th>Consentement</th>
            <th>Durée</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{CONSENT_COOKIE}</td>
            <td>Mémoriser vos choix sur les cookies</td>
            <td>Non requis (strictement nécessaire)</td>
            <td>6 mois</td>
          </tr>
          <tr>
            <td>sb-… (Supabase)</td>
            <td>Maintenir votre connexion à l&apos;espace membre</td>
            <td>Non requis (strictement nécessaire)</td>
            <td>Durée de la session [À VÉRIFIER]</td>
          </tr>
          <tr>
            <td>Plausible</td>
            <td>Mesure d&apos;audience agrégée, sans cookie ni identifiant persistant</td>
            <td>Non requis</td>
            <td>Aucun cookie</td>
          </tr>
          <tr>
            <td>_ga, _ga_… (Google Analytics 4)</td>
            <td>Statistiques détaillées de visite</td>
            <td>Oui</td>
            <td>13 mois maximum</td>
          </tr>
          <tr>
            <td>_gcl_… (Google Ads)</td>
            <td>Mesure des conversions publicitaires</td>
            <td>Oui</td>
            <td>13 mois maximum [À VÉRIFIER]</td>
          </tr>
          <tr>
            <td>ref (affiliation, phase 10)</td>
            <td>Attribuer une vente à un partenaire</td>
            <td>Oui [À VÉRIFIER]</td>
            <td>30 jours</td>
          </tr>
        </tbody>
      </table>

      <h2>Google Consent Mode</h2>
      <p>
        Les services Google ne sont chargés qu&apos;après votre accord. Ils reçoivent alors
        l&apos;état de votre consentement (statistiques, publicité) et le respectent. Si vous
        retirez votre accord, ce nouvel état leur est transmis immédiatement.
      </p>
    </LegalPage>
  );
}
