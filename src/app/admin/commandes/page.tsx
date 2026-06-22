import { createClient } from "@/lib/supabase/server";
import { formatPrice, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/EmptyState";
import { ShoppingCart } from "lucide-react";
import { OrderActions } from "./OrderActions";
import { OrderSearch } from "./OrderSearch";

export default async function AdminCommandesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from("orders")
    .select("*, webinars(title)")
    .order("created_at", { ascending: false });

  if (q) {
    query = query.ilike("user_email", `%${q}%`);
  }

  const { data: orders } = await query;

  const statusVariant = (status: string) => {
    switch (status) {
      case "paid":
        return "success" as const;
      case "refunded":
        return "error" as const;
      default:
        return "warning" as const;
    }
  };

  const statusLabel = (status: string) => {
    switch (status) {
      case "paid":
        return "Payée";
      case "refunded":
        return "Remboursée";
      default:
        return "En attente";
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Commandes</h1>

      <OrderSearch defaultQuery={q} />

      {orders && orders.length > 0 ? (
        <div className="mt-6 rounded-xl border border-border bg-white overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-surface/50">
                  <th className="text-left px-4 py-3 font-medium text-muted">
                    Email
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted">
                    Webinaire
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted">
                    Montant
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted">
                    Statut
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted">
                    Date
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted">
                    Accès jusqu&apos;au
                  </th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => {
                  const webinar = order.webinars as unknown as {
                    title: string;
                  } | null;
                  return (
                    <tr
                      key={order.id}
                      className="border-b border-border last:border-0 hover:bg-surface/30 transition-colors"
                    >
                      <td className="px-4 py-3 font-medium">
                        {order.user_email}
                      </td>
                      <td className="px-4 py-3 text-muted">
                        {webinar?.title || "—"}
                      </td>
                      <td className="px-4 py-3">
                        {formatPrice(order.amount_paid_cents)}
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant={statusVariant(order.status)}>
                          {statusLabel(order.status)}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-muted">
                        {formatDate(order.created_at)}
                      </td>
                      <td className="px-4 py-3 text-muted">
                        {formatDate(order.access_expires_at)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <OrderActions
                          orderId={order.id}
                          status={order.status}
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState
          icon={<ShoppingCart className="h-12 w-12" />}
          title={q ? "Aucun résultat" : "Aucune commande"}
          description={
            q
              ? "Aucune commande ne correspond à cette recherche."
              : "Les commandes apparaîtront ici après le premier achat."
          }
          className="mt-6"
        />
      )}
    </div>
  );
}
