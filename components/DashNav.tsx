"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS: [string, string][] = [
  ["/dashboard", "Overview"],
  ["/dashboard/transcripts", "Transcripts"],
  ["/dashboard/upload", "Upload"],
  ["/dashboard/settings", "Settings"],
];

export default function DashNav() {
  const path = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto md:flex-col" aria-label="Dashboard">
      {ITEMS.map(([href, label]) => {
        const active =
          href === "/dashboard"
            ? path === href
            : path.startsWith(href) || (href === "/dashboard/transcripts" && path.startsWith("/dashboard/jobs"));
        return (
          <Link key={href} href={href} aria-current={active ? "page" : undefined}
            className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition ${active ? "bg-primary-soft text-primary" : "text-muted hover:bg-mist hover:text-ink"}`}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
