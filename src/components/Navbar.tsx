import { NAV_ITEMS, SITE_NAME } from "@/lib/constants";
import { getUser } from "@/lib/auth";
import Link from "next/link";
import { NavbarClient } from "./NavbarClient";

export async function Navbar() {
  const user = await getUser();

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link
          href="/"
          className="text-xl font-bold text-brand font-heading tracking-tight hover:text-brand-dark transition-colors"
        >
          {SITE_NAME}
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative text-sm font-medium text-muted hover:text-foreground transition-colors after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-brand after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <NavbarClient user={user} />
      </nav>
    </header>
  );
}
