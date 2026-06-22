import { requireAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { getStripe } from "@/lib/stripe";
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
      .select("*")
      .eq("id", id)
      .single();

    if (!order) {
      return NextResponse.json(
        { error: "Commande introuvable." },
        { status: 404 }
      );
    }

    if (order.status === "refunded") {
      return NextResponse.json(
        { error: "Commande déjà remboursée." },
        { status: 400 }
      );
    }

    if (!order.stripe_payment_intent_id) {
      return NextResponse.json(
        { error: "Pas d'intent de paiement associé." },
        { status: 400 }
      );
    }

    // Refund via Stripe
    await getStripe().refunds.create({
      payment_intent: order.stripe_payment_intent_id,
    });

    // Update order status
    await supabase
      .from("orders")
      .update({ status: "refunded" })
      .eq("id", id);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Refund error:", err);
    return NextResponse.json(
      { error: "Erreur lors du remboursement." },
      { status: 500 }
    );
  }
}
