"use client";

import { Button } from "@/components/ui/Button";
import { Upload, CheckCircle, AlertCircle } from "lucide-react";
import { useRef, useState } from "react";

interface TusUploaderProps {
  webinarTitle: string;
  onComplete: (videoId: string) => void;
}

export function TusUploader({ webinarTitle, onComplete }: TusUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [status, setStatus] = useState<"idle" | "uploading" | "done" | "error">(
    "idle"
  );
  const [error, setError] = useState("");

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setStatus("uploading");
    setProgress(0);
    setError("");

    try {
      // 1. Create video on Bunny + get TUS auth
      const res = await fetch("/api/bunny/create-video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: webinarTitle }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Erreur serveur.");
      }

      const { videoId, tusEndpoint, tusHeaders } = await res.json();

      // 2. Upload via tus-js-client
      const { Upload: TusUpload } = await import("tus-js-client");

      const upload = new TusUpload(file, {
        endpoint: tusEndpoint,
        retryDelays: [0, 1000, 3000, 5000],
        metadata: {
          filetype: file.type,
          title: webinarTitle,
        },
        headers: {
          AuthorizationSignature: tusHeaders.AuthorizationSignature,
          AuthorizationExpire: tusHeaders.AuthorizationExpire?.toString() || "",
          VideoId: tusHeaders.VideoId,
          LibraryId: tusHeaders.LibraryId,
        },
        onError(err) {
          console.error("TUS upload error:", err);
          setStatus("error");
          setError("L'upload a échoué. Réessayez.");
        },
        onProgress(bytesUploaded, bytesTotal) {
          setProgress(Math.round((bytesUploaded / bytesTotal) * 100));
        },
        onSuccess() {
          setStatus("done");
          setProgress(100);
          onComplete(videoId);
        },
      });

      upload.start();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Erreur inconnue.");
    }
  }

  return (
    <div className="space-y-3">
      {status === "idle" && (
        <div>
          <Button
            type="button"
            variant="outline"
            onClick={() => inputRef.current?.click()}
          >
            <Upload className="h-4 w-4" />
            Sélectionner une vidéo
          </Button>
          <input
            ref={inputRef}
            type="file"
            accept="video/*"
            onChange={handleFile}
            className="sr-only"
          />
          <p className="text-xs text-muted mt-1">
            Formats : MP4, MOV, AVI, MKV. Upload repris automatiquement en cas
            d&apos;interruption.
          </p>
        </div>
      )}

      {status === "uploading" && progress !== null && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Upload en cours...</span>
            <span className="font-medium">{progress}%</span>
          </div>
          <div className="h-2 rounded-full bg-surface-dark overflow-hidden">
            <div
              className="h-full rounded-full bg-brand transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {status === "done" && (
        <div className="flex items-center gap-2 text-sm text-success">
          <CheckCircle className="h-4 w-4" />
          Vidéo uploadée avec succès
        </div>
      )}

      {status === "error" && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-error">
            <AlertCircle className="h-4 w-4" />
            {error}
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setStatus("idle");
              setError("");
            }}
          >
            Réessayer
          </Button>
        </div>
      )}
    </div>
  );
}
