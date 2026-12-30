import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import AutoRefresh from "@/components/AutoRefresh";
import JobList, { type JobRow } from "@/components/JobList";

const C = 251.33; // circumference of the progress ring (r = 40)

export default async function Overview() {
  const supabase = await createClient();
  const { data: profile } = await supabase.from("profiles").select("credit_seconds").single();
  const { data } = await supabase
    .from("jobs")
    .select("id, title, status, duration_seconds, created_at")
    .order("created_at", { ascending: false })
    .limit(200);

  const jobs = (data ?? []) as JobRow[];
  const seconds = profile?.credit_seconds ?? 0;
  const done = jobs.filter((j) => j.status === "done");
  const usedMin = Math.ceil(done.reduce((a, j) => a + (j.duration_seconds ?? 0), 0) / 60);
  const busy = jobs.filter((j) => j.status === "queued" || j.status === "processing").length;
  const pct = Math.min(1, seconds / 1800);

  const stats: [string, string | number][] = [
    ["Transcripts", jobs.length],
    ["Minutes transcribed", usedMin],
    ["In progress", busy],
  ];

  return (
    <main className="mx-auto max-w-5xl px-6 py-8">
      <style>{`@keyframes ringdraw{from{stroke-dashoffset:${C}}}`}</style>
      <AutoRefresh active={busy > 0} />

      <div className="flex flex-wrap items-end justify-between gap-4" style={{ animation: "rise .5s both" }}>
        <div>
          <h1 className="font-display text-3xl font-bold md:text-4xl">Welcome back</h1>
          <p className="mt-1 text-muted">Here is what is happening with your transcripts.</p>
        </div>
        <Link href="/dashboard/upload" className="rounded-full bg-primary px-6 py-3 font-semibold text-onprimary transition hover:bg-primary-hover">
          Upload a recording
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card3d flex items-center gap-4 rounded-2xl border border-line bg-card p-5" style={{ animation: "rise .5s .05s both" }}>
          <svg width="84" height="84" viewBox="0 0 100 100" aria-hidden>
            <circle cx="50" cy="50" r="40" fill="none" stroke="rgb(var(--border))" strokeWidth="9" />
            <circle cx="50" cy="50" r="40" fill="none" stroke="rgb(var(--primary))" strokeWidth="9" strokeLinecap="round"
              strokeDasharray={C} strokeDashoffset={C * (1 - pct)} transform="rotate(-90 50 50)"
              style={{ animation: "ringdraw 1.2s ease-out both" }} />
          </svg>
          <div>
            <p className="font-display text-3xl font-bold">{Math.floor(seconds / 60)}</p>
            <p className="text-sm text-muted">minutes left</p>
          </div>
        </div>
        {stats.map(([label, value], i) => (
          <div key={label} className="card3d rounded-2xl border border-line bg-card p-5" style={{ animation: `rise .5s ${0.1 + i * 0.07}s both` }}>
            <p className="font-display text-4xl font-bold">{value}</p>
            <p className="mt-1 text-sm text-muted">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <section className="overflow-hidden rounded-2xl border border-line bg-card lg:col-span-2" style={{ animation: "rise .5s .2s both" }}>
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h2 className="font-semibold">Recent transcripts</h2>
            <Link href="/dashboard/transcripts" className="text-sm text-primary hover:underline">View all</Link>
          </div>
          <JobList jobs={jobs.slice(0, 5)} empty="No transcripts yet. Upload an audio or video file to get your first one." />
        </section>

        <aside className="space-y-4" style={{ animation: "rise .5s .3s both" }}>
          <div className="rounded-2xl bg-primary p-6 text-onprimary">
            <h2 className="font-display text-xl font-bold">Get more accurate results</h2>
            <p className="mt-2 text-sm opacity-90">Add names, places and jargon on the upload page and the engine listens for them first.</p>
          </div>
          <div className="rounded-2xl border border-line bg-card p-6">
            <h2 className="font-semibold">Nigerian languages</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Yoruba", "Igbo", "Hausa", "Pidgin"].map((l) => (
                <span key={l} className="rounded-full bg-flag-soft px-3 py-1 text-xs font-semibold text-flag-text">{l} · soon</span>
              ))}
            </div>
            <Link href="/languages" className="mt-4 inline-block text-sm text-primary hover:underline">See the plan</Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
