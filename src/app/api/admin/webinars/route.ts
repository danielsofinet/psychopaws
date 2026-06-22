import { requireAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await requireAdmin();
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("webinars")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Erreur serveur." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const supabase = await createClient();
    const body = await request.json();

    const { data, error } = await supabase
      .from("webinars")
      .insert({
        title: body.title,
        slug: body.slug,
        subtitle: body.subtitle || null,
        description: body.description || null,
        poster_image_url: body.poster_image_url || null,
        price_cents: body.price_cents,
        currency: body.currency || "EUR",
        bunny_video_id: body.bunny_video_id || null,
        status: body.status || "draft",
        access_mode: body.access_mode || "days_after_purchase",
        access_fixed_expiry: body.access_fixed_expiry || null,
        access_days_after_purchase: body.access_days_after_purchase || 30,
      })
      .select()
      .single();

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "Ce slug est déjà utilisé." },
          { status: 409 }
        );
      }
      throw error;
    }

    return NextResponse.json(data, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de la création." },
      { status: 500 }
    );
  }
}
