"use client";

import { Button } from "@/components/ui/Button";
import { NAV_ITEMS } from "@/lib/constants";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function NavbarClient({ user }: { user: User | null }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.refresh();
  }

  return (
    <>
      <div className="hidden md:flex items-center gap-3">
        {user ? (
          <>
            <Link href="/mon-compte">
              <Button variant="ghost" size="sm">
                Mon compte
              </Button>
            </Link>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              Déconnexion
            </Button>
          </>
        ) : (
          <Link href="/connexion">
            <Button size="sm">Se connecter</Button>
          </Link>
        )}
      </div>

      {/* Mobile menu toggle */}
      <button
        className="md:hidden p-2 text-foreground cursor-pointer"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
      >
        {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-16 left-0 right-0 border-b border-border bg-background p-4 flex flex-col gap-3 md:hidden shadow-lg">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-muted hover:text-foreground py-2"
            >
              {item.label}
            </Link>
          ))}
          <div className="border-t border-border pt-3 flex flex-col gap-2">
            {user ? (
              <>
                <Link href="/mon-compte" onClick={() => setMenuOpen(false)}>
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    Mon compte
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSignOut}
                  className="w-full"
                >
                  Déconnexion
                </Button>
              </>
            ) : (
              <Link href="/connexion" onClick={() => setMenuOpen(false)}>
                <Button size="sm" className="w-full">
                  Se connecter
                </Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </>
  );
}
