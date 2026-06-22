import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
};

export default function ConfidentialitePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Politique de confidentialité</h1>
      <div className="prose prose-sm max-w-none text-foreground/80 space-y-6">
        <section>
          <h2>Responsable du traitement</h2>
          <p>
            [Nom de l&apos;entreprise], [adresse], est responsable du traitement des
            données personnelles collectées sur ce site.
          </p>
        </section>

        <section>
          <h2>Données collectées</h2>
          <p>Nous collectons les données suivantes :</p>
          <ul>
            <li>Adresse email (pour la création de compte et la communication)</li>
            <li>Données de paiement (traitées par Stripe, non stockées sur nos serveurs)</li>
            <li>Historique des achats et accès aux replays</li>
            <li>Consentement marketing (opt-in explicite)</li>
          </ul>
        </section>

        <section>
          <h2>Finalité du traitement</h2>
          <p>Vos données sont utilisées pour :</p>
          <ul>
            <li>Gérer votre compte et vos accès aux replays</li>
            <li>Traiter vos paiements</li>
            <li>Vous envoyer des confirmations d&apos;achat</li>
            <li>Vous informer de nouveaux webinaires (uniquement si vous avez consenti)</li>
          </ul>
        </section>

        <section>
          <h2>Base légale</h2>
          <p>
            Le traitement de vos données repose sur l&apos;exécution d&apos;un contrat
            (achat de replay), votre consentement (marketing) et nos obligations
            légales (facturation).
          </p>
        </section>

        <section>
          <h2>Durée de conservation</h2>
          <p>
            Vos données sont conservées pendant la durée de votre compte et
            jusqu&apos;à 3 ans après votre dernier achat, conformément aux obligations
            légales en matière de facturation.
          </p>
        </section>

        <section>
          <h2>Vos droits</h2>
          <p>
            Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de
            rectification, d&apos;effacement, de limitation, de portabilité et
            d&apos;opposition. Pour exercer ces droits, contactez-nous à [email de
            contact].
          </p>
        </section>

        <section>
          <h2>Cookies</h2>
          <p>
            Ce site utilise des cookies strictement nécessaires au fonctionnement
            (authentification, session). Aucun cookie publicitaire ou de suivi
            n&apos;est utilisé. Voir notre bandeau cookies pour plus de détails.
          </p>
        </section>

        <section>
          <h2>Sous-traitants</h2>
          <ul>
            <li>Supabase (base de données, authentification) — Francfort, Allemagne</li>
            <li>Stripe (paiements) — États-Unis, clauses contractuelles types</li>
            <li>Bunny.net (hébergement vidéo) — Union Européenne</li>
            <li>Resend (envoi d&apos;emails) — États-Unis, clauses contractuelles types</li>
            <li>Vercel (hébergement web) — États-Unis, clauses contractuelles types</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
