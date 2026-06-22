import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { createClient } from "@/lib/supabase/server";
import { formatPrice, formatDate } from "@/lib/utils";
import { Clock, Play, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BuyButton } from "./BuyButton";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: webinar } = await supabase
    .from("webinars")
    .select("title, subtitle")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (!webinar) return { title: "Replay introuvable" };

  return {
    title: webinar.title,
    description: webinar.subtitle || undefined,
  };
}

export default async function WebinarDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: webinar } = await supabase
    .from("webinars")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (!webinar) notFound();

  const accessLabel =
    webinar.access_mode === "fixed_date" && webinar.access_fixed_expiry
      ? `Accès jusqu'au ${formatDate(webinar.access_fixed_expiry)}`
      : `${webinar.access_days_after_purchase} jours d'accès après achat`;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="grid lg:grid-cols-5 gap-10">
        {/* Poster */}
        <div className="lg:col-span-3">
          <div className="relative aspect-video rounded-xl overflow-hidden bg-surface shadow-md">
            {webinar.poster_image_url ? (
              <Image
                src={webinar.poster_image_url}
                alt={webinar.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-muted">
                <Play className="h-16 w-16" />
              </div>
            )}
          </div>

          {/* Description */}
          {webinar.description && (
            <div className="mt-8">
              <h2 className="text-xl font-semibold mb-4">Description</h2>
              <div
                className="prose prose-sm max-w-none text-foreground/80"
                dangerouslySetInnerHTML={{ __html: webinar.description }}
              />
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-2">
          <div className="sticky top-24 rounded-xl border border-border bg-white p-6 shadow-sm flex flex-col gap-5">
            <div>
              <h1 className="text-2xl font-bold leading-snug">
                {webinar.title}
              </h1>
              {webinar.subtitle && (
                <p className="mt-2 text-muted">{webinar.subtitle}</p>
              )}
            </div>

            <div className="flex items-center gap-2 text-sm text-muted">
              <Clock className="h-4 w-4" />
              <span>{accessLabel}</span>
            </div>

            <div className="border-t border-border pt-4">
              <p className="text-3xl font-bold text-brand">
                {formatPrice(webinar.price_cents, webinar.currency)}
              </p>
              <p className="text-xs text-muted mt-1">
                TVA non applicable, art. 293 B du CGI
              </p>
            </div>

            <BuyButton webinarId={webinar.id} webinarTitle={webinar.title} />

            <div className="flex items-start gap-2 text-xs text-muted">
              <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" />
              <span>
                Paiement sécurisé par Stripe. Accès immédiat après achat.
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge>Replay</Badge>
              <Badge>Streaming</Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
