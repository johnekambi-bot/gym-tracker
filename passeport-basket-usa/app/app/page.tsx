import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export const metadata = { title: "Mon Passeport" };

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Mon Passeport</h1>
      <Card>
        <CardTitle>Bienvenue</CardTitle>
        <CardDescription>
          Votre tableau de bord (prochaine action, progression, dates clés, badges) arrive en phase
          4. Votre compte est bien créé.
        </CardDescription>
      </Card>
    </div>
  );
}
