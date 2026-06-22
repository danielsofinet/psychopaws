import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export function Spinner({ className }: { className?: string }) {
  return (
    <div className="flex items-center justify-center p-8" role="status">
      <Loader2 className={cn("h-6 w-6 animate-spin text-brand", className)} />
      <span className="sr-only">Chargement...</span>
    </div>
  );
}
