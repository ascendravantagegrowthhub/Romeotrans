import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import DashNav from "@/components/DashNav";
import ThemeToggle from "@/components/ThemeToggle";
import Styles3D from "@/components/Styles3D";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: profile } = await supabase.from("profiles").select("email, credit_seconds").single();
  const seconds = profile?.credit_seconds ?? 0;
  const pct = Math.min(100, Math.round((seconds / 1800) * 100));

  return (
    <div className="min-h-screen md:flex">
      <Styles3D />
      <aside className="flex flex-col gap-5 border-b border-line bg-card p-4 print:hidden md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0 md:border-b-0 md:border-r md:p-5">
        <Link href="/" className="flex items-center gap-2.5 font-display text-xl font-bold">
          <img src="/logo-mark.png" alt="" width={34} height={34} className="rounded-lg" />
          <span>Romeo<span className="text-primary">trans</span></span>
        </Link>
        <DashNav />
        <div className="rounded-xl border border-line bg-mist p-4 md:mt-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Minutes left</p>
          <p className="mt-1 font-display text-3xl font-bold">{Math.floor(seconds / 60)}</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 md:mt-auto">
          <ThemeToggle />
          <form action="/auth/signout" method="post"><button className="text-sm text-muted underline hover:text-ink">Log out</button></form>
        </div>
        <p className="truncate text-xs text-muted">{profile?.email}</p>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
