import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-20">
      <h1 className="text-4xl font-bold">Conteneurs Portugal</h1>
      <p className="mt-4 text-muted-foreground">
        Vente de conteneurs maritimes et modulaires neufs et d&apos;occasion.
      </p>
      <div className="mt-8 flex gap-4">
        <Link href="/login">
          <Button>Se connecter</Button>
        </Link>
        <Link href="/register">
          <Button variant="outline">Créer un compte</Button>
        </Link>
      </div>
    </main>
  );
}