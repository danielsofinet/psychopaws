"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { slugify } from "@/lib/utils";
import type { Webinar } from "@/types";
import { Save, Trash2, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { TusUploader } from "@/components/TusUploader";
import { RichTextEditor } from "@/components/RichTextEditor";

interface WebinarFormProps {
  webinar?: Webinar;
}

export function WebinarForm({ webinar }: WebinarFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [dirty, setDirty] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const [title, setTitle] = useState(webinar?.title || "");
  const [slug, setSlug] = useState(webinar?.slug || "");
  const [subtitle, setSubtitle] = useState(webinar?.subtitle || "");
  const [description, setDescription] = useState(webinar?.description || "");
  const [priceCents, setPriceCents] = useState(
    webinar ? (webinar.price_cents / 100).toString() : ""
  );
  const [posterUrl, setPosterUrl] = useState(webinar?.poster_image_url || "");
  const [bunnyVideoId, setBunnyVideoId] = useState(
    webinar?.bunny_video_id || ""
  );
  const [status, setStatus] = useState(webinar?.status || "draft");
  const [accessMode, setAccessMode] = useState(
    webinar?.access_mode || "days_after_purchase"
  );
  const [accessDays, setAccessDays] = useState(
    (webinar?.access_days_after_purchase || 30).toString()
  );
  const [accessFixedExpiry, setAccessFixedExpiry] = useState(
    webinar?.access_fixed_expiry?.split("T")[0] || ""
  );

  const [autoSlug, setAutoSlug] = useState(!webinar);

  // Unsaved changes warning
  useEffect(() => {
    if (!dirty) return;

    function handleBeforeUnload(e: BeforeUnloadEvent) {
      e.preventDefault();
    }

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [dirty]);

  function handleTitleChange(value: string) {
    setTitle(value);
    setDirty(true);
    if (autoSlug) setSlug(slugify(value));
  }

  async function handlePosterUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/admin/upload-poster", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setPosterUrl(data.url);
      setDirty(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur d'upload.");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const body = {
      title,
      slug,
      subtitle: subtitle || null,
      description: description || null,
      poster_image_url: posterUrl || null,
      price_cents: Math.round(parseFloat(priceCents || "0") * 100),
      bunny_video_id: bunnyVideoId || null,
      status,
      access_mode: accessMode,
      access_days_after_purchase: parseInt(accessDays) || 30,
      access_fixed_expiry:
        accessMode === "fixed_date" && accessFixedExpiry
          ? new Date(accessFixedExpiry).toISOString()
          : null,
    };

    try {
      const url = webinar
        ? `/api/admin/webinars/${webinar.id}`
        : "/api/admin/webinars";
      const method = webinar ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setDirty(false);
      router.push("/admin/webinaires");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de sauvegarde.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!webinar) return;
    if (!confirm("Supprimer ce webinaire ? Cette action est irréversible."))
      return;

    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/webinars/${webinar.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Erreur de suppression.");
      router.push("/admin/webinaires");
      router.refresh();
    } catch {
      setError("Impossible de supprimer (des commandes existent peut-être).");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      )}

      <Card className="space-y-4">
        <h2 className="font-semibold text-lg">Informations générales</h2>

        <Input
          id="title"
          label="Titre"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          required
          placeholder="Ex : Comprendre l'anxiété du chien"
        />

        <div className="flex gap-4 items-end">
          <div className="flex-1">
            <Input
              id="slug"
              label="Slug (URL)"
              value={slug}
              onChange={(e) => {
                setSlug(e.target.value);
                setAutoSlug(false);
                setDirty(true);
              }}
              required
              placeholder="comprendre-lanxiete-du-chien"
            />
          </div>
          {!autoSlug && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setSlug(slugify(title));
                setAutoSlug(true);
              }}
            >
              Auto
            </Button>
          )}
        </div>

        <Input
          id="subtitle"
          label="Sous-titre"
          value={subtitle}
          onChange={(e) => {
            setSubtitle(e.target.value);
            setDirty(true);
          }}
          placeholder="Une courte description"
        />

        <div>
          <label className="text-sm font-medium text-foreground block mb-1.5">
            Description (HTML)
          </label>
          <RichTextEditor
            content={description}
            onChange={(val) => {
              setDescription(val);
              setDirty(true);
            }}
          />
        </div>
      </Card>

      <Card className="space-y-4">
        <h2 className="font-semibold text-lg">Image et vidéo</h2>

        <div>
          <label className="text-sm font-medium text-foreground block mb-1.5">
            Image poster
          </label>
          {posterUrl && (
            <img
              src={posterUrl}
              alt="Poster"
              className="w-48 aspect-video object-cover rounded-lg mb-2 border border-border"
            />
          )}
          <label className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-4 py-2 text-sm font-medium cursor-pointer hover:bg-surface transition-colors">
            <Upload className="h-4 w-4" />
            {posterUrl ? "Changer l'image" : "Uploader une image"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handlePosterUpload}
              className="sr-only"
            />
          </label>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground block mb-1.5">
            Vidéo (Bunny Stream)
          </label>
          {bunnyVideoId ? (
            <div className="flex items-center gap-2">
              <Input
                id="bunny_video_id"
                value={bunnyVideoId}
                onChange={(e) => {
                  setBunnyVideoId(e.target.value);
                  setDirty(true);
                }}
                placeholder="ID vidéo Bunny"
              />
            </div>
          ) : (
            <TusUploader
              webinarTitle={title || "Nouveau webinaire"}
              onComplete={(videoId) => {
                setBunnyVideoId(videoId);
                setDirty(true);
              }}
            />
          )}
        </div>
      </Card>

      <Card className="space-y-4">
        <h2 className="font-semibold text-lg">Tarification et accès</h2>

        <Input
          id="price"
          label="Prix (EUR)"
          type="number"
          step="0.01"
          min="0"
          value={priceCents}
          onChange={(e) => {
            setPriceCents(e.target.value);
            setDirty(true);
          }}
          required
          placeholder="29.00"
        />

        <div>
          <label className="text-sm font-medium text-foreground block mb-1.5">
            Mode d&apos;accès
          </label>
          <select
            value={accessMode}
            onChange={(e) => {
              setAccessMode(e.target.value as "fixed_date" | "days_after_purchase");
              setDirty(true);
            }}
            className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand cursor-pointer"
          >
            <option value="days_after_purchase">
              Jours après achat
            </option>
            <option value="fixed_date">Date fixe d&apos;expiration</option>
          </select>
        </div>

        {accessMode === "days_after_purchase" ? (
          <Input
            id="access_days"
            label="Nombre de jours d'accès"
            type="number"
            min="1"
            value={accessDays}
            onChange={(e) => {
              setAccessDays(e.target.value);
              setDirty(true);
            }}
          />
        ) : (
          <Input
            id="access_expiry"
            label="Date d'expiration"
            type="date"
            value={accessFixedExpiry}
            onChange={(e) => {
              setAccessFixedExpiry(e.target.value);
              setDirty(true);
            }}
          />
        )}
      </Card>

      <Card className="space-y-4">
        <h2 className="font-semibold text-lg">Publication</h2>

        <div className="flex items-center gap-3">
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={status === "published"}
              onChange={(e) => {
                setStatus(e.target.checked ? "published" : "draft");
                setDirty(true);
              }}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-border rounded-full peer peer-checked:bg-brand transition-colors after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full" />
          </label>
          <span className="text-sm font-medium">
            {status === "published" ? "Publié" : "Brouillon"}
          </span>
        </div>
      </Card>

      <div className="flex items-center justify-between">
        <div className="flex gap-3">
          <Button type="submit" loading={saving}>
            <Save className="h-4 w-4" />
            {webinar ? "Enregistrer" : "Créer le webinaire"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
          >
            Annuler
          </Button>
        </div>

        {webinar && (
          <Button
            type="button"
            variant="danger"
            loading={deleting}
            onClick={handleDelete}
          >
            <Trash2 className="h-4 w-4" />
            Supprimer
          </Button>
        )}
      </div>
    </form>
  );
}
