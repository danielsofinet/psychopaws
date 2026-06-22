import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { WatchClient } from "./WatchClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return { title: `Regarder — ${slug}` };
}

export default async function WatchPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await requireUser();
  const supabase = await createClient();

  // Get webinar
  const { data: webinar } = await supabase
    .from("webinars")
    .select("id, title, slug, bunny_video_id")
    .eq("slug", slug)
    .single();

  if (!webinar) notFound();

  // Check user has a valid, non-expired paid order
  const now = new Date().toISOString();
  const { data: order } = await supabase
    .from("orders")
    .select("id, access_expires_at")
    .eq("user_id", user.id)
    .eq("webinar_id", webinar.id)
    .eq("status", "paid")
    .gte("access_expires_at", now)
    .limit(1)
    .single();

  if (!order) {
    redirect(`/replays/${slug}?access=expired`);
  }

  if (!webinar.bunny_video_id) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">{webinar.title}</h1>
        <p className="text-muted">
          La vidéo n&apos;est pas encore disponible. Revenez bientôt.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">{webinar.title}</h1>
      <WatchClient
        webinarId={webinar.id}
        userEmail={user.email || ""}
      />
    </div>
  );
}
