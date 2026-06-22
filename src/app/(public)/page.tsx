import { Button } from "@/components/ui/Button";
import { WebinarCard } from "@/components/WebinarCard";
import { createClient } from "@/lib/supabase/server";
import { Sparkles, BookOpen, Heart, ArrowRight } from "lucide-react";
import Link from "next/link";

const VALUE_PROP_ICONS = [
  <Sparkles key="sparkles" className="h-6 w-6" />,
  <BookOpen key="book" className="h-6 w-6" />,
  <Heart key="heart" className="h-6 w-6" />,
];

export default async function HomePage() {
  const supabase = await createClient();

  const { data: heroContent } = await supabase
    .from("site_content")
    .select("value")
    .eq("key", "landing_hero")
    .single();

  const { data: valuePropsContent } = await supabase
    .from("site_content")
    .select("value")
    .eq("key", "landing_value_props")
    .single();

  const { data: webinars } = await supabase
    .from("webinars")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false })
    .limit(6);

  const hero = heroContent?.value as {
    title: string;
    subtitle: string;
    cta_text: string;
  } | null;

  const valueProps = (valuePropsContent?.value || []) as {
    title: string;
    description: string;
  }[];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand">
        {/* Organic background shapes */}
        <div className="absolute inset-0">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full bg-black/5 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-white/[0.03] blur-2xl rotate-12" />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 py-28 md:py-40 text-center">
          <span className="inline-block text-white/60 text-sm font-medium tracking-wider uppercase mb-6 animate-[fadeIn_0.5s_ease-out]">
            Psychologie animale
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight animate-[slideUp_0.6s_ease-out]">
            {hero?.title || "Comprenez vos animaux"}
          </h1>

          <p className="mt-6 text-lg md:text-xl text-white/70 max-w-xl mx-auto leading-relaxed animate-[slideUp_0.7s_ease-out]">
            {hero?.subtitle ||
              "Webinaires en psychologie animale par une professionnelle passionnée"}
          </p>

          <div className="mt-10 animate-[slideUp_0.8s_ease-out]">
            <Link href="/replays">
              <Button
                size="lg"
                className="bg-white text-brand hover:bg-white/90 active:scale-[0.97] text-base px-8 py-4 shadow-xl shadow-black/10 transition-all duration-200"
              >
                {hero?.cta_text || "Découvrir les replays"}
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" className="w-full h-auto">
            <path
              d="M0 80V40C240 70 480 20 720 40C960 60 1200 10 1440 40V80H0Z"
              fill="#FAF8F5"
            />
          </svg>
        </div>
      </section>

      {/* Value Props */}
      {valueProps.length > 0 && (
        <section className="py-24 px-4">
          <div className="mx-auto max-w-5xl grid md:grid-cols-3 gap-6 md:gap-8">
            {valueProps.map((prop, i) => (
              <div
                key={i}
                className="stagger-item group relative rounded-2xl border border-border bg-white p-8 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="inline-flex rounded-xl bg-brand/10 p-3 text-brand mb-5 group-hover:bg-brand group-hover:text-white transition-colors duration-300">
                  {VALUE_PROP_ICONS[i % VALUE_PROP_ICONS.length]}
                </div>
                <h3 className="text-lg font-semibold mb-2 font-heading">
                  {prop.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {prop.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Featured Webinars */}
      <section className="py-24 px-4 bg-surface/40">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-14">
            <span className="text-brand text-sm font-medium tracking-wider uppercase">
              Catalogue
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mt-3 tracking-tight">
              Nos replays
            </h2>
            <p className="mt-4 text-muted text-lg max-w-md mx-auto">
              Accédez à nos webinaires enregistrés, à regarder à votre rythme.
            </p>
          </div>

          {webinars && webinars.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {webinars.map((webinar, i) => (
                <div key={webinar.id} className="stagger-item">
                  <WebinarCard webinar={webinar} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="inline-flex rounded-full bg-brand/10 p-4 mb-4">
                <BookOpen className="h-8 w-8 text-brand" />
              </div>
              <p className="text-muted text-lg">
                Les replays arrivent bientôt. Revenez nous voir !
              </p>
            </div>
          )}

          {webinars && webinars.length > 0 && (
            <div className="text-center mt-12">
              <Link href="/replays">
                <Button variant="outline" size="lg" className="group">
                  Voir tous les replays
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Prêt à mieux comprendre votre animal ?
          </h2>
          <p className="mt-4 text-muted text-lg max-w-md mx-auto">
            Commencez avec un replay et découvrez une approche bienveillante de la psychologie animale.
          </p>
          <div className="mt-8">
            <Link href="/replays">
              <Button size="lg" className="px-8 py-4 text-base shadow-lg shadow-brand/20">
                Parcourir les replays
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
