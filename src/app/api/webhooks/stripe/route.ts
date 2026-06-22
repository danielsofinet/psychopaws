import { createAdminClient } from "@/lib/supabase/admin";
import { getStripe } from "@/lib/stripe";
import { getResend } from "@/lib/resend";
import { NextResponse } from "next/server";
import type Stripe from "stripe";

export async function POST(request: Request) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = getStripe().webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    await handleCheckoutCompleted(session);
  }

  return NextResponse.json({ received: true });
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const supabase = createAdminClient();
  const webinarId = session.metadata?.webinar_id;
  const customerEmail = session.customer_details?.email;

  if (!webinarId || !customerEmail) {
    console.error("Missing webinar_id or email in session:", session.id);
    return;
  }

  // Check for duplicate
  const { data: existing } = await supabase
    .from("orders")
    .select("id")
    .eq("stripe_session_id", session.id)
    .single();

  if (existing) return;

  // Get webinar for access computation
  const { data: webinar } = await supabase
    .from("webinars")
    .select("*")
    .eq("id", webinarId)
    .single();

  if (!webinar) {
    console.error("Webinar not found:", webinarId);
    return;
  }

  // Find or create user
  let userId: string;
  const { data: existingUsers } = await supabase.auth.admin.listUsers();
  const existingUser = existingUsers?.users?.find(
    (u) => u.email === customerEmail
  );

  if (existingUser) {
    userId = existingUser.id;
  } else {
    const { data: newUser, error: createError } =
      await supabase.auth.admin.createUser({
        email: customerEmail,
        email_confirm: true,
      });

    if (createError || !newUser.user) {
      console.error("Failed to create user:", createError);
      return;
    }
    userId = newUser.user.id;
  }

  // Compute access expiry
  let accessExpiresAt: string;
  if (webinar.access_mode === "fixed_date" && webinar.access_fixed_expiry) {
    accessExpiresAt = webinar.access_fixed_expiry;
  } else {
    const expiry = new Date();
    expiry.setDate(expiry.getDate() + (webinar.access_days_after_purchase || 30));
    accessExpiresAt = expiry.toISOString();
  }

  // Check marketing opt-in from consent
  const marketingOptIn =
    session.consent?.promotions === "opt_in";

  // Insert order
  const { error: orderError } = await supabase.from("orders").insert({
    user_id: userId,
    user_email: customerEmail,
    webinar_id: webinarId,
    stripe_session_id: session.id,
    stripe_payment_intent_id:
      typeof session.payment_intent === "string"
        ? session.payment_intent
        : null,
    amount_paid_cents: session.amount_total || webinar.price_cents,
    status: "paid",
    purchased_at: new Date().toISOString(),
    access_expires_at: accessExpiresAt,
    marketing_opt_in: marketingOptIn,
  });

  if (orderError) {
    console.error("Failed to insert order:", orderError);
    return;
  }

  // Send receipt email with magic link
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  try {
    if (process.env.RESEND_API_KEY) {
      await getResend().emails.send({
        from: "Psychopaws <noreply@psychopaws.fr>",
        to: customerEmail,
        subject: `Confirmation d'achat — ${webinar.title}`,
        html: `
          <h1>Merci pour votre achat !</h1>
          <p>Vous avez acheté le replay : <strong>${webinar.title}</strong></p>
          <p>Votre accès est valide jusqu'au <strong>${new Date(accessExpiresAt).toLocaleDateString("fr-FR")}</strong>.</p>
          <p><a href="${siteUrl}/connexion">Connectez-vous</a> pour accéder à votre replay.</p>
          <p>À bientôt,<br/>L'équipe Psychopaws</p>
        `,
      });
    }
  } catch (emailError) {
    console.error("Failed to send receipt email:", emailError);
    // Don't fail the webhook for email errors
  }
}
