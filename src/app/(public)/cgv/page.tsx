import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
};

export default function CGVPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Conditions générales de vente</h1>
      <div className="prose prose-sm max-w-none text-foreground/80 space-y-6">
        <section>
          <h2>Article 1 — Objet</h2>
          <p>
            Les présentes conditions générales de vente (CGV) régissent la vente
            de replays de webinaires en ligne proposés sur le site Psychopaws.
            Toute commande implique l&apos;acceptation pleine et entière des présentes
            CGV.
          </p>
        </section>

        <section>
          <h2>Article 2 — Produits</h2>
          <p>
            Les produits proposés sont des accès temporaires à des enregistrements
            vidéo de webinaires (replays). Chaque replay est accessible en
            streaming pendant une durée limitée à compter de l&apos;achat, indiquée
            sur la fiche produit.
          </p>
        </section>

        <section>
          <h2>Article 3 — Prix</h2>
          <p>
            Les prix sont indiqués en euros TTC. TVA non applicable, article
            293 B du Code Général des Impôts. Le vendeur se réserve le droit de
            modifier ses prix à tout moment, les produits étant facturés sur la
            base du tarif en vigueur au moment de la commande.
          </p>
        </section>

        <section>
          <h2>Article 4 — Commande et paiement</h2>
          <p>
            Le paiement s&apos;effectue en ligne par carte bancaire via la plateforme
            sécurisée Stripe. La commande est confirmée après validation du
            paiement. Un email de confirmation est envoyé à l&apos;adresse indiquée.
          </p>
        </section>

        <section>
          <h2>Article 5 — Droit de rétractation</h2>
          <p>
            Conformément à l&apos;article L221-28 du Code de la consommation, le droit
            de rétractation ne peut être exercé pour les contenus numériques
            fournis sur un support immatériel dont l&apos;exécution a commencé avec
            l&apos;accord du consommateur. En validant votre achat, vous reconnaissez
            renoncer expressément à votre droit de rétractation dès le début de
            la lecture du replay.
          </p>
        </section>

        <section>
          <h2>Article 6 — Accès au contenu</h2>
          <p>
            L&apos;accès au replay est personnel et non cessible. Il est strictement
            interdit de télécharger, copier, enregistrer, partager ou diffuser le
            contenu. Tout manquement entraînera la résiliation immédiate de
            l&apos;accès sans remboursement.
          </p>
        </section>

        <section>
          <h2>Article 7 — Responsabilité</h2>
          <p>
            Le vendeur ne saurait être tenu responsable des dommages résultant
            d&apos;une mauvaise utilisation du contenu. Les informations délivrées
            lors des webinaires sont à titre éducatif et ne se substituent pas à
            une consultation vétérinaire.
          </p>
        </section>

        <section>
          <h2>Article 8 — Litiges</h2>
          <p>
            En cas de litige, une solution amiable sera recherchée avant toute
            action judiciaire. À défaut, les tribunaux compétents seront ceux du
            lieu du siège social du vendeur. Le droit français est applicable.
          </p>
          <p>
            Conformément à l&apos;article L612-1 du Code de la consommation, le
            consommateur peut recourir gratuitement à un médiateur de la
            consommation en vue de la résolution amiable du litige.
          </p>
        </section>
      </div>
    </div>
  );
}
