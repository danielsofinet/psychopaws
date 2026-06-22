"use client";

import { Spinner } from "@/components/ui/Spinner";
import { useEffect, useRef, useState } from "react";

export function WatchClient({
  webinarId,
  userEmail,
}: {
  webinarId: string;
  userEmail: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let hls: import("hls.js").default | null = null;

    async function loadVideo() {
      try {
        const res = await fetch("/api/bunny/playback-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ webinarId }),
        });

        if (!res.ok) {
          const data = await res.json();
          setError(data.error || "Impossible de charger la vidéo.");
          setLoading(false);
          return;
        }

        const { url } = await res.json();
        const video = videoRef.current;
        if (!video) return;

        const Hls = (await import("hls.js")).default;

        if (Hls.isSupported()) {
          hls = new Hls({
            enableWorker: true,
            maxBufferLength: 30,
          });
          hls.loadSource(url);
          hls.attachMedia(video);
          hls.on(Hls.Events.MANIFEST_PARSED, () => {
            setLoading(false);
          });
          hls.on(Hls.Events.ERROR, (_, data) => {
            if (data.fatal) {
              setError("Erreur de lecture vidéo. Rechargez la page.");
              setLoading(false);
            }
          });
        } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
          // Safari native HLS
          video.src = url;
          video.addEventListener("loadedmetadata", () => setLoading(false));
        } else {
          setError("Votre navigateur ne supporte pas la lecture vidéo.");
          setLoading(false);
        }
      } catch {
        setError("Impossible de charger la vidéo. Réessayez.");
        setLoading(false);
      }
    }

    loadVideo();

    return () => {
      hls?.destroy();
    };
  }, [webinarId]);

  return (
    <div className="relative rounded-xl overflow-hidden bg-black aspect-video shadow-lg">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black z-10">
          <Spinner className="text-white" />
        </div>
      )}

      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-black z-10">
          <p className="text-white text-center px-4">{error}</p>
        </div>
      )}

      <video
        ref={videoRef}
        controls
        controlsList="nodownload"
        onContextMenu={(e) => e.preventDefault()}
        className="w-full h-full"
        playsInline
      />

      {/* Email watermark overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-20 flex items-end justify-end p-4"
        aria-hidden="true"
      >
        <span className="text-white/20 text-xs select-none">{userEmail}</span>
      </div>
    </div>
  );
}
