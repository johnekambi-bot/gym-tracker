import { Container } from "@/components/ui/container";
import { Notice } from "@/components/ui/notice";
import { isPlaceholder } from "@/config/company";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  /** Date de dernière mise à jour du modèle (JJ/MM/AAAA). */
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <Container size="prose" className="py-12">
      <article className="prose-fr">
        <h1>{title}</h1>
        <Notice>
          <strong>Modèle à faire valider par un avocat.</strong> Les mentions entre crochets « [À
          COMPLÉTER] » ou « [À VÉRIFIER] » doivent être renseignées ou confirmées avant la mise en
          ligne.
        </Notice>
        <p className="text-muted-foreground text-sm">Dernière mise à jour : {updated}</p>
        {children}
      </article>
    </Container>
  );
}

/** Affiche une valeur de configuration ; les emplacements à compléter sont surlignés. */
export function Field({ value }: { value: string }) {
  if (isPlaceholder(value)) {
    return <mark className="rounded bg-amber-200 px-1 text-amber-950">{value}</mark>;
  }
  return <>{value}</>;
}
