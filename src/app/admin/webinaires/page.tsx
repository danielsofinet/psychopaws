import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/EmptyState";
import { createClient } from "@/lib/supabase/server";
import { formatPrice, formatDate } from "@/lib/utils";
import { Plus, Video } from "lucide-react";
import Link from "next/link";

export default async function AdminWebinairesPage() {
  const supabase = await createClient();

  const { data: webinars } = await supabase
    .from("webinars")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Webinaires</h1>
        <Link href="/admin/webinaires/nouveau">
          <Button>
            <Plus className="h-4 w-4" />
            Nouveau
          </Button>
        </Link>
      </div>

      {webinars && webinars.length > 0 ? (
        <div className="rounded-xl border border-border bg-white overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-surface/50">
                  <th className="text-left px-4 py-3 font-medium text-muted">
                    Titre
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted">
                    Statut
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted">
                    Prix
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted">
                    Créé le
                  </th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {webinars.map((w) => (
                  <tr
                    key={w.id}
                    className="border-b border-border last:border-0 hover:bg-surface/30 transition-colors"
                  >
                    <td className="px-4 py-3 font-medium">{w.title}</td>
                    <td className="px-4 py-3">
                      <Badge
                        variant={
                          w.status === "published" ? "success" : "default"
                        }
                      >
                        {w.status === "published" ? "Publié" : "Brouillon"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      {formatPrice(w.price_cents, w.currency)}
                    </td>
                    <td className="px-4 py-3 text-muted">
                      {formatDate(w.created_at)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/admin/webinaires/${w.id}`}
                        className="text-brand hover:underline font-medium"
                      >
                        Modifier
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState
          icon={<Video className="h-12 w-12" />}
          title="Aucun webinaire"
          description="Créez votre premier webinaire pour commencer."
          action={
            <Link href="/admin/webinaires/nouveau">
              <Button>
                <Plus className="h-4 w-4" />
                Créer un webinaire
              </Button>
            </Link>
          }
        />
      )}
    </div>
  );
}
