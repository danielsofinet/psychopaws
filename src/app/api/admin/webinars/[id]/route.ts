import { requireAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;
    const supabase = await createClient();
    const body = await request.json();

    const { data, error } = await supabase
      .from("webinars")
      .update({
        ...(body.title !== undefined && { title: body.title }),
        ...(body.slug !== undefined && { slug: body.slug }),
        ...(body.subtitle !== undefined && { subtitle: body.subtitle }),
        ...(body.description !== undefined && { description: body.description }),
        ...(body.poster_image_url !== undefined && {
          poster_image_url: body.poster_image_url,
        }),
        ...(body.price_cents !== undefined && { price_cents: body.price_cents }),
        ...(body.bunny_video_id !== undefined && {
          bunny_video_id: body.bunny_video_id,
        }),
        ...(body.status !== undefined && { status: body.status }),
        ...(body.access_mode !== undefined && { access_mode: body.access_mode }),
        ...(body.access_fixed_expiry !== undefined && {
          access_fixed_expiry: body.access_fixed_expiry,
        }),
        ...(body.access_days_after_purchase !== undefined && {
          access_days_after_purchase: body.access_days_after_purchase,
        }),
      })
      .eq("id", id)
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

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de la mise à jour." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;
    const supabase = await createClient();

    const { error } = await supabase.from("webinars").delete().eq("id", id);

    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de la suppression." },
      { status: 500 }
    );
  }
}
