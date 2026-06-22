"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { createClient } from "@/lib/supabase/client";
import { CheckCircle, Mail } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

function SignInForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const searchParams = useSearchParams();
  const authError = searchParams.get("error");
  const next = searchParams.get("next") || "/mon-compte";

  async function handleMagicLink(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });

    setLoading(false);
    if (error) {
      setError("Une erreur est survenue. Veuillez réessayer.");
    } else {
      setSent(true);
    }
  }

  async function handleGoogle() {
    setGoogleLoading(true);
    setError("");

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });

    if (error) {
      setGoogleLoading(false);
      setError("Une erreur est survenue avec Google. Veuillez réessayer.");
    }
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center text-center gap-4">
        <div className="rounded-full bg-green-100 p-3">
          <CheckCircle className="h-8 w-8 text-success" />
        </div>
        <h2 className="text-2xl font-semibold">Vérifiez vos emails</h2>
        <p className="text-muted max-w-sm">
          Un lien de connexion a été envoyé à{" "}
          <strong className="text-foreground">{email}</strong>. Cliquez dessus
          pour accéder à votre compte.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 w-full max-w-sm">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Connexion</h1>
        <p className="mt-2 text-muted">
          Accédez à vos webinaires achetés
        </p>
      </div>

      {(authError || error) && (
        <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800">
          {error || "Erreur d'authentification. Veuillez réessayer."}
        </div>
      )}

      <Button
        variant="outline"
        size="lg"
        onClick={handleGoogle}
        loading={googleLoading}
        className="w-full"
      >
        <svg className="h-5 w-5" viewBox="0 0 24 24">
          <path
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
            fill="#4285F4"
          />
          <path
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            fill="#34A853"
          />
          <path
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            fill="#FBBC05"
          />
          <path
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            fill="#EA4335"
          />
        </svg>
        Continuer avec Google
      </Button>

      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs text-muted uppercase">ou</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={handleMagicLink} className="flex flex-col gap-4">
        <Input
          id="email"
          label="Adresse email"
          type="email"
          placeholder="vous@exemple.fr"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />
        <Button type="submit" size="lg" loading={loading} className="w-full">
          <Mail className="h-4 w-4" />
          Recevoir un lien de connexion
        </Button>
      </form>

      <p className="text-xs text-center text-muted">
        En vous connectant, vous acceptez nos{" "}
        <a href="/cgv" className="underline hover:text-foreground">
          CGV
        </a>{" "}
        et notre{" "}
        <a href="/confidentialite" className="underline hover:text-foreground">
          politique de confidentialité
        </a>
        .
      </p>
    </div>
  );
}

export default function ConnexionPage() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16">
      <Suspense>
        <SignInForm />
      </Suspense>
    </div>
  );
}
