"use client";

import { Button } from "@/components/ui/Button";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";

export function BuyButton({
  webinarId,
  webinarTitle,
}: {
  webinarId: string;
  webinarTitle: string;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleBuy() {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ webinarId }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Une erreur est survenue.");
        return;
      }

      // Redirect to Stripe Checkout
      window.location.href = data.url;
    } catch {
      setError("Impossible de contacter le serveur. Réessayez.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <Button size="lg" loading={loading} onClick={handleBuy} className="w-full">
        <ShoppingCart className="h-4 w-4" />
        Acheter le replay
      </Button>
      {error && (
        <p className="text-xs text-error text-center">{error}</p>
      )}
    </div>
  );
}
