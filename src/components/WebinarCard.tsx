import { formatPrice } from "@/lib/utils";
import type { Webinar } from "@/types";
import { Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function WebinarCard({ webinar }: { webinar: Webinar }) {
  return (
    <Link
      href={`/replays/${webinar.slug}`}
      className="group block rounded-2xl border border-border bg-white overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative aspect-video bg-surface overflow-hidden">
        {webinar.poster_image_url ? (
          <Image
            src={webinar.poster_image_url}
            alt={webinar.title}
            fill
            className="object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand/10 to-brand/5">
            <div className="rounded-full bg-white/80 p-4 shadow-sm group-hover:scale-110 transition-transform duration-300">
              <Play className="h-8 w-8 text-brand" />
            </div>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-5 flex flex-col gap-2">
        <h3 className="font-semibold text-foreground leading-snug group-hover:text-brand transition-colors duration-200 line-clamp-2">
          {webinar.title}
        </h3>
        {webinar.subtitle && (
          <p className="text-sm text-muted line-clamp-2 leading-relaxed">
            {webinar.subtitle}
          </p>
        )}
        <div className="flex items-center justify-between mt-2 pt-3 border-t border-border/60">
          <p className="text-lg font-bold text-brand">
            {formatPrice(webinar.price_cents, webinar.currency)}
          </p>
          <span className="text-xs text-muted font-medium uppercase tracking-wider">
            Replay
          </span>
        </div>
      </div>
    </Link>
  );
}
