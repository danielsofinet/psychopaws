import { createAdminClient } from "@/lib/supabase/admin";
import { getStripe } from "@/lib/stripe";
import { rateLimit } from "@/lib/rate-limit";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const headerStore = await headers();
    const ip = headerStore.get("x-forwarded-for") || "unknown";
    const { ok } = rateLimit(`checkout:${ip}`, {
      limit: 10,
      windowMs: 60_000,
    });
    if (!ok) {
      return NextResponse.json(
        { error: "Trop de requêtes. Réessayez dans une minute." },
        { status: 429 }
      );
    }

    const { webinarId } = await request.json();
    if (!webinarId) {
      return NextResponse.json(
        { error: "ID du webinaire requis." },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();
    const { data: webinar, error } = await supabase
      .from("webinars")
      .select("id, title, price_cents, currency, status")
      .eq("id", webinarId)
      .eq("status", "published")
      .single();

    if (error || !webinar) {
      return NextResponse.json(
        { error: "Webinaire introuvable." },
        { status: 404 }
      );
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: webinar.currency.toLowerCase(),
            unit_amount: webinar.price_cents,
            product_data: {
              name: webinar.title,
              description: "Replay de webinaire — accès limité dans le temps",
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        webinar_id: webinar.id,
      },
      custom_fields: [
        {
          key: "withdrawal_waiver",
          label: {
            type: "custom",
            custom:
              "Je renonce à mon droit de rétractation et souhaite accéder au contenu immédiatement",
          },
          type: "dropdown",
          dropdown: {
            options: [{ label: "Oui, j'accepte", value: "accepted" }],
          },
        },
      ],
      consent_collection: {
        promotions: "auto",
      },
      success_url: `${siteUrl}/mon-compte?purchase=success`,
      cancel_url: `${siteUrl}/replays/${webinar.id}`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Checkout error:", err);
    return NextResponse.json(
      { error: "Impossible de créer la session de paiement." },
      { status: 500 }
    );
  }
}
