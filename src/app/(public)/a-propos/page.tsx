import { createClient } from "@/lib/supabase/server";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos",
};

export default async function AboutPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("site_content")
    .select("value")
    .eq("key", "about")
    .single();

  const about = data?.value as { title: string; content: string } | null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-8">
        {about?.title || "À propos"}
      </h1>
      {about?.content ? (
        <div
          className="prose prose-lg max-w-none text-foreground/80"
          dangerouslySetInnerHTML={{ __html: about.content }}
        />
      ) : (
        <p className="text-muted">Contenu à venir.</p>
      )}
    </div>
  );
}
