"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { RichTextEditor } from "@/components/RichTextEditor";
import { Input } from "@/components/ui/Input";
import { Save, CheckCircle } from "lucide-react";
import { useEffect, useState } from "react";

interface HeroContent {
  title: string;
  subtitle: string;
  cta_text: string;
}

interface AboutContent {
  title: string;
  content: string;
}

export default function AdminContenuPage() {
  const [hero, setHero] = useState<HeroContent>({
    title: "",
    subtitle: "",
    cta_text: "",
  });
  const [about, setAbout] = useState<AboutContent>({ title: "", content: "" });
  const [savingHero, setSavingHero] = useState(false);
  const [savingAbout, setSavingAbout] = useState(false);
  const [heroSaved, setHeroSaved] = useState(false);
  const [aboutSaved, setAboutSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [heroRes, aboutRes] = await Promise.all([
          fetch("/api/admin/content?key=landing_hero"),
          fetch("/api/admin/content?key=about"),
        ]);

        if (heroRes.ok) {
          const data = await heroRes.json();
          setHero(data.value as HeroContent);
        }
        if (aboutRes.ok) {
          const data = await aboutRes.json();
          setAbout(data.value as AboutContent);
        }
      } catch {
        // Content may not exist yet
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  async function saveHero() {
    setSavingHero(true);
    setHeroSaved(false);
    try {
      await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: "landing_hero", value: hero }),
      });
      setHeroSaved(true);
      setTimeout(() => setHeroSaved(false), 2000);
    } catch {
      alert("Erreur de sauvegarde.");
    } finally {
      setSavingHero(false);
    }
  }

  async function saveAbout() {
    setSavingAbout(true);
    setAboutSaved(false);
    try {
      await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: "about", value: about }),
      });
      setAboutSaved(true);
      setTimeout(() => setAboutSaved(false), 2000);
    } catch {
      alert("Erreur de sauvegarde.");
    } finally {
      setSavingAbout(false);
    }
  }

  if (loading) {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-6">Contenu du site</h1>
        <p className="text-muted">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-3xl">
      <h1 className="text-2xl font-bold">Contenu du site</h1>

      {/* Hero section */}
      <Card className="space-y-4">
        <h2 className="font-semibold text-lg">Page d&apos;accueil (Hero)</h2>

        <Input
          id="hero_title"
          label="Titre principal"
          value={hero.title}
          onChange={(e) => setHero({ ...hero, title: e.target.value })}
          placeholder="Comprenez vos animaux"
        />

        <Input
          id="hero_subtitle"
          label="Sous-titre"
          value={hero.subtitle}
          onChange={(e) => setHero({ ...hero, subtitle: e.target.value })}
          placeholder="Webinaires en psychologie animale..."
        />

        <Input
          id="hero_cta"
          label="Texte du bouton"
          value={hero.cta_text}
          onChange={(e) => setHero({ ...hero, cta_text: e.target.value })}
          placeholder="Découvrir les replays"
        />

        <div className="flex items-center gap-3">
          <Button onClick={saveHero} loading={savingHero}>
            <Save className="h-4 w-4" />
            Enregistrer
          </Button>
          {heroSaved && (
            <span className="flex items-center gap-1 text-sm text-success">
              <CheckCircle className="h-4 w-4" />
              Sauvegardé
            </span>
          )}
        </div>
      </Card>

      {/* About section */}
      <Card className="space-y-4">
        <h2 className="font-semibold text-lg">Page À propos</h2>

        <Input
          id="about_title"
          label="Titre"
          value={about.title}
          onChange={(e) => setAbout({ ...about, title: e.target.value })}
          placeholder="À propos"
        />

        <div>
          <label className="text-sm font-medium text-foreground block mb-1.5">
            Contenu
          </label>
          <RichTextEditor
            content={about.content}
            onChange={(html) => setAbout({ ...about, content: html })}
          />
        </div>

        <div className="flex items-center gap-3">
          <Button onClick={saveAbout} loading={savingAbout}>
            <Save className="h-4 w-4" />
            Enregistrer
          </Button>
          {aboutSaved && (
            <span className="flex items-center gap-1 text-sm text-success">
              <CheckCircle className="h-4 w-4" />
              Sauvegardé
            </span>
          )}
        </div>
      </Card>
    </div>
  );
}
