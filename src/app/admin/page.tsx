import { Card } from "@/components/ui/Card";
import { createClient } from "@/lib/supabase/server";
import { formatPrice } from "@/lib/utils";
import { DollarSign, ShoppingCart, Video } from "lucide-react";

export default async function AdminDashboard() {
  const supabase = await createClient();

  const [
    { count: webinarCount },
    { count: orderCount },
    { data: orders },
  ] = await Promise.all([
    supabase.from("webinars").select("*", { count: "exact", head: true }),
    supabase
      .from("orders")
      .select("*", { count: "exact", head: true })
      .eq("status", "paid"),
    supabase
      .from("orders")
      .select("amount_paid_cents")
      .eq("status", "paid"),
  ]);

  const totalRevenue =
    orders?.reduce((sum, o) => sum + o.amount_paid_cents, 0) || 0;

  const stats = [
    {
      label: "Webinaires",
      value: webinarCount ?? 0,
      icon: <Video className="h-5 w-5" />,
    },
    {
      label: "Commandes",
      value: orderCount ?? 0,
      icon: <ShoppingCart className="h-5 w-5" />,
    },
    {
      label: "Revenu total",
      value: formatPrice(totalRevenue),
      icon: <DollarSign className="h-5 w-5" />,
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Tableau de bord</h1>

      <div className="grid sm:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="flex items-center gap-4">
            <div className="rounded-lg bg-brand/10 p-3 text-brand">
              {stat.icon}
            </div>
            <div>
              <p className="text-sm text-muted">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
