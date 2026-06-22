import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales",
};

export default function MentionsLegalesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Mentions légales</h1>
      <div className="prose prose-sm max-w-none text-foreground/80 space-y-6">
        <section>
          <h2>Éditeur du site</h2>
          <p>
            [Nom de l&apos;entreprise ou de l&apos;auto-entrepreneur]<br />
            [Adresse postale]<br />
            [Numéro SIRET]<br />
            [Email de contact]<br />
            [Numéro de téléphone]
          </p>
          <p>
            Directeur de la publication : [Nom du responsable]
          </p>
        </section>

        <section>
          <h2>Hébergement</h2>
          <p>
            Ce site est hébergé par Vercel Inc., 440 N Barranca Ave #4133,
            Covina, CA 91723, États-Unis.
          </p>
        </section>

        <section>
          <h2>Propriété intellectuelle</h2>
          <p>
            L&apos;ensemble des contenus présents sur ce site (textes, images,
            vidéos, logos) sont protégés par le droit d&apos;auteur. Toute
            reproduction, même partielle, est interdite sans autorisation
            préalable.
          </p>
        </section>

        <section>
          <h2>Données personnelles</h2>
          <p>
            Pour en savoir plus sur le traitement de vos données personnelles,
            consultez notre{" "}
            <a href="/confidentialite" className="text-brand underline">
              politique de confidentialité
            </a>
            .
          </p>
        </section>

        <section>
          <h2>Crédits</h2>
          <p>
            Site conçu et développé par [Nom du développeur / agence].
          </p>
        </section>
      </div>
    </div>
  );
}
