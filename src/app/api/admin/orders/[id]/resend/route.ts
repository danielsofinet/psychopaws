import { requireAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { getResend } from "@/lib/resend";
import { NextResponse } from "next/server";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;
    const supabase = await createClient();

    const { data: order } = await supabase
      .from("orders")
      .select("*, webinars(title)")
      .eq("id", id)
      .single();

    if (!order) {
      return NextResponse.json(
        { error: "Commande introuvable." },
        { status: 404 }
      );
    }

    const webinar = order.webinars as unknown as { title: string };
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    await getResend().emails.send({
      from: "Psychopaws <noreply@psychopaws.fr>",
      to: order.user_email,
      subject: `Confirmation d'achat — ${webinar.title}`,
      html: `
        <h1>Merci pour votre achat !</h1>
        <p>Vous avez acheté le replay : <strong>${webinar.title}</strong></p>
        <p>Votre accès est valide jusqu'au <strong>${new Date(order.access_expires_at).toLocaleDateString("fr-FR")}</strong>.</p>
        <p><a href="${siteUrl}/connexion">Connectez-vous</a> pour accéder à votre replay.</p>
        <p>À bientôt,<br/>L'équipe Psychopaws</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Resend email error:", err);
    return NextResponse.json(
      { error: "Erreur lors de l'envoi." },
      { status: 500 }
    );
  }
}
