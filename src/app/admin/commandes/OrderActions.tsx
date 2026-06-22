"use client";

import { Button } from "@/components/ui/Button";
import { Mail, RotateCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function OrderActions({
  orderId,
  status,
}: {
  orderId: string;
  status: string;
}) {
  const router = useRouter();
  const [resending, setResending] = useState(false);
  const [refunding, setRefunding] = useState(false);

  async function handleResend() {
    setResending(true);
    try {
      const res = await fetch(`/api/admin/orders/${orderId}/resend`, {
        method: "POST",
      });
      if (!res.ok) {
        const data = await res.json();
        alert(data.error || "Erreur.");
      } else {
        alert("Email renvoyé.");
      }
    } catch {
      alert("Erreur réseau.");
    } finally {
      setResending(false);
    }
  }

  async function handleRefund() {
    if (!confirm("Confirmer le remboursement ? Cette action est irréversible."))
      return;

    setRefunding(true);
    try {
      const res = await fetch(`/api/admin/orders/${orderId}/refund`, {
        method: "POST",
      });
      if (!res.ok) {
        const data = await res.json();
        alert(data.error || "Erreur.");
      } else {
        router.refresh();
      }
    } catch {
      alert("Erreur réseau.");
    } finally {
      setRefunding(false);
    }
  }

  return (
    <div className="flex items-center gap-1 justify-end">
      <Button
        variant="ghost"
        size="sm"
        onClick={handleResend}
        loading={resending}
        title="Renvoyer l'email de confirmation"
      >
        <Mail className="h-3.5 w-3.5" />
      </Button>
      {status === "paid" && (
        <Button
          variant="ghost"
          size="sm"
          onClick={handleRefund}
          loading={refunding}
          title="Rembourser"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </Button>
      )}
    </div>
  );
}
