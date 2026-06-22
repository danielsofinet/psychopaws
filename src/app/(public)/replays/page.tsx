import { WebinarCard } from "@/components/WebinarCard";
import { EmptyState } from "@/components/EmptyState";
import { createClient } from "@/lib/supabase/server";
import { Search } from "lucide-react";
import type { Metadata } from "next";
import { CatalogueFilters } from "./CatalogueFilters";

export const metadata: Metadata = {
  title: "Replays",
  description: "Découvrez tous nos webinaires en psychologie animale.",
};

export default async function ReplaysPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; sort?: string }>;
}) {
  const { q, sort } = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from("webinars")
    .select("*")
    .eq("status", "published");

  if (q) {
    query = query.ilike("title", `%${q}%`);
  }

  if (sort === "price_asc") {
    query = query.order("price_cents", { ascending: true });
  } else if (sort === "price_desc") {
    query = query.order("price_cents", { ascending: false });
  } else {
    query = query.order("created_at", { ascending: false });
  }

  const { data: webinars } = await query;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold">Replays</h1>
        <p className="mt-2 text-muted">
          Tous nos webinaires enregistrés, accessibles en streaming.
        </p>
      </div>

      <CatalogueFilters defaultQuery={q} defaultSort={sort} />

      {webinars && webinars.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {webinars.map((webinar) => (
            <WebinarCard key={webinar.id} webinar={webinar} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Search className="h-12 w-12" />}
          title={q ? "Aucun résultat" : "Aucun replay disponible"}
          description={
            q
              ? `Aucun webinaire ne correspond à "${q}". Essayez un autre terme.`
              : "Les replays arrivent bientôt. Revenez nous voir !"
          }
        />
      )}
    </div>
  );
}
