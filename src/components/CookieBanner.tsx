"use client";

import { Button } from "@/components/ui/Button";
import { useEffect, useState } from "react";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) setVisible(true);
  }, []);

  function accept() {
    localStorage.setItem("cookie-consent", "accepted");
    setVisible(false);
  }

  function decline() {
    localStorage.setItem("cookie-consent", "declined");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-50 p-4 animate-[slideUp_0.3s_ease-out]"
      role="dialog"
      aria-label="Consentement cookies"
    >
      <div className="mx-auto max-w-2xl rounded-xl border border-border bg-white p-4 shadow-lg flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <p className="text-sm text-foreground flex-1">
          Ce site utilise des cookies strictement nécessaires au fonctionnement
          (authentification, session). Aucun cookie publicitaire n&apos;est
          utilisé.{" "}
          <a
            href="/confidentialite"
            className="text-brand underline hover:text-brand-dark"
          >
            En savoir plus
          </a>
        </p>
        <div className="flex gap-2 shrink-0">
          <Button variant="outline" size="sm" onClick={decline}>
            Refuser
          </Button>
          <Button size="sm" onClick={accept}>
            Accepter
          </Button>
        </div>
      </div>
    </div>
  );
}
