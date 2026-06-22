import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/EmptyState";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";
import { BookOpen, Play } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mon compte",
};

export default async function MonComptePage() {
  const user = await requireUser();
  const supabase = await createClient();

  const { data: orders } = await supabase
    .from("orders")
    .select("*, webinars(*)")
    .eq("user_id", user.id)
    .eq("status", "paid")
    .order("purchased_at", { ascending: false });

  const now = new Date().toISOString();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Ma bibliothèque</h1>
        <p className="mt-2 text-muted">
          Vos webinaires achetés. Bon visionnage !
        </p>
      </div>

      {orders && orders.length > 0 ? (
        <div className="grid gap-4">
          {orders.map((order) => {
            const webinar = order.webinars as unknown as {
              title: string;
              slug: string;
              poster_image_url: string | null;
              subtitle: string | null;
            };
            const expired = order.access_expires_at < now;

            return (
              <div
                key={order.id}
                className="flex flex-col sm:flex-row gap-4 rounded-xl border border-border bg-white p-4 shadow-sm"
              >
                <div className="relative w-full sm:w-48 aspect-video rounded-lg overflow-hidden bg-surface shrink-0">
                  {webinar?.poster_image_url ? (
                    <Image
                      src={webinar.poster_image_url}
                      alt={webinar.title}
                      fill
                      className="object-cover"
                      sizes="200px"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-muted">
                      <Play className="h-8 w-8" />
                    </div>
                  )}
                </div>

                <div className="flex flex-col justify-between flex-1 gap-3">
                  <div>
                    <h3 className="font-semibold text-lg">
                      {webinar?.title || "Webinaire"}
                    </h3>
                    {webinar?.subtitle && (
                      <p className="text-sm text-muted mt-1">
                        {webinar.subtitle}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      {expired ? (
                        <Badge variant="error">Accès expiré</Badge>
                      ) : (
                        <Badge variant="success">
                          Accès jusqu&apos;au{" "}
                          {formatDate(order.access_expires_at)}
                        </Badge>
                      )}
                    </div>

                    {!expired && webinar?.slug && (
                      <Link href={`/regarder/${webinar.slug}`}>
                        <Button size="sm">
                          <Play className="h-4 w-4" />
                          Regarder
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={<BookOpen className="h-12 w-12" />}
          title="Aucun replay acheté"
          description="Parcourez notre catalogue et achetez votre premier webinaire."
          action={
            <Link href="/replays">
              <Button>Voir les replays</Button>
            </Link>
          }
        />
      )}
    </div>
  );
}
