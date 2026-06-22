import { createClient } from "@/lib/supabase/server";
import { signPlaybackUrl } from "@/lib/bunny";
import { rateLimit } from "@/lib/rate-limit";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const headerStore = await headers();
    const ip = headerStore.get("x-forwarded-for") || "unknown";
    const { ok } = rateLimit(`playback:${ip}`, {
      limit: 20,
      windowMs: 60_000,
    });
    if (!ok) {
      return NextResponse.json(
        { error: "Trop de requêtes." },
        { status: 429 }
      );
    }

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: "Non authentifié." },
        { status: 401 }
      );
    }

    const { webinarId } = await request.json();
    if (!webinarId) {
      return NextResponse.json(
        { error: "ID du webinaire requis." },
        { status: 400 }
      );
    }

    // Get webinar
    const { data: webinar } = await supabase
      .from("webinars")
      .select("id, bunny_video_id")
      .eq("id", webinarId)
      .single();

    if (!webinar?.bunny_video_id) {
      return NextResponse.json(
        { error: "Vidéo introuvable." },
        { status: 404 }
      );
    }

    // Check valid paid order with active access
    const now = new Date().toISOString();
    const { data: order } = await supabase
      .from("orders")
      .select("id")
      .eq("user_id", user.id)
      .eq("webinar_id", webinarId)
      .eq("status", "paid")
      .gte("access_expires_at", now)
      .limit(1)
      .single();

    if (!order) {
      return NextResponse.json(
        { error: "Accès non autorisé ou expiré." },
        { status: 403 }
      );
    }

    // Generate signed URL (4h expiry)
    const url = signPlaybackUrl(webinar.bunny_video_id, 14400);

    return NextResponse.json({ url, email: user.email });
  } catch (err) {
    console.error("Playback token error:", err);
    return NextResponse.json(
      { error: "Impossible de générer le lien de lecture." },
      { status: 500 }
    );
  }
}
