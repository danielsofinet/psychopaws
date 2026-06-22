"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function AdminNavClient({
  href,
  label,
  mobile,
}: {
  href: string;
  label: string;
  mobile?: boolean;
}) {
  const pathname = usePathname();
  const isActive = pathname === href || (href !== "/admin" && pathname.startsWith(href));

  if (mobile) {
    return (
      <Link
        href={href}
        className={cn(
          "whitespace-nowrap px-3 py-3 text-sm font-medium border-b-2 transition-colors",
          isActive
            ? "border-brand text-brand"
            : "border-transparent text-muted hover:text-foreground"
        )}
      >
        {label}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        isActive
          ? "bg-brand/10 text-brand"
          : "text-muted hover:bg-surface hover:text-foreground"
      )}
    >
      {label}
    </Link>
  );
}
