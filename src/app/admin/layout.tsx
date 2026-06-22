import { requireAdmin } from "@/lib/auth";
import { ADMIN_NAV, SITE_NAME } from "@/lib/constants";
import Link from "next/link";
import { AdminNavClient } from "./AdminNavClient";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();

  return (
    <div className="flex min-h-dvh">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col border-r border-border bg-white">
        <div className="flex h-16 items-center px-6 border-b border-border">
          <Link href="/admin" className="text-lg font-bold text-brand font-heading">
            {SITE_NAME}
          </Link>
          <span className="ml-2 text-xs bg-brand/10 text-brand px-2 py-0.5 rounded-full font-medium">
            Admin
          </span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          {ADMIN_NAV.map((item) => (
            <AdminNavClient key={item.href} href={item.href} label={item.label} />
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <Link
            href="/"
            className="text-sm text-muted hover:text-foreground transition-colors"
          >
            &larr; Retour au site
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile header */}
        <header className="lg:hidden flex h-14 items-center justify-between border-b border-border bg-white px-4">
          <Link href="/admin" className="text-lg font-bold text-brand font-heading">
            {SITE_NAME} Admin
          </Link>
          <Link
            href="/"
            className="text-sm text-muted hover:text-foreground transition-colors"
          >
            Site &rarr;
          </Link>
        </header>

        {/* Mobile nav */}
        <nav className="lg:hidden flex overflow-x-auto border-b border-border bg-white px-4 gap-1">
          {ADMIN_NAV.map((item) => (
            <AdminNavClient
              key={item.href}
              href={item.href}
              label={item.label}
              mobile
            />
          ))}
        </nav>

        <main className="flex-1 bg-background p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
