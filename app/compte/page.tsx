import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function ComptePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  return (
    <main className="mx-auto max-w-2xl px-6 py-20">
      <h1 className="text-2xl font-bold">Mon compte</h1>
      <p className="mt-2 text-muted-foreground">
        Connecté en tant que {user.email}
      </p>
    </main>
  );
}