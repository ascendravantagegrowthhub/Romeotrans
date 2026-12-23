import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import AutoRefresh from "@/components/AutoRefresh";
import ThemeToggle from "@/components/ThemeToggle";

const STATUS: Record<string, string> = {
  uploaded: "Uploaded",
  queued: "Waiting to start",
  processing: "Transcribing",
  done: "Ready",
  failed: "Failed",
};

export default async function Dashboard() {
  const supabase = await createClient();
  const { data: profile } = await supabase.from("profiles").select("email, credit_seconds").single();
  const { data: jobs } = await supabase
    .from("jobs")
    .select("id, title, status, duration_seconds, created_at")
    .order("created_at", { ascending: false })
    .limit(50);

  const minutes = Math.floor((profile?.credit_seconds ?? 0) / 60);
  const running = (jobs ?? []).some((j) => j.status === "queued" || j.status === "processing");

  return (
    <main className="mx-auto max-w-4xl px-6 py-8">
      <AutoRefresh active={running} />
      <header className="flex items-center justify-between">
        <Link href="/" className="font-display text-2xl font-bold">Romeotrans</Link>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <form action="/auth/signout" method="post">
            <button className="text-sm underline">Log out</button>
          </form>
        </div>
      </header>

      <section className="mt-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Your transcripts</h1>
          <p className="mt-1 text-ink/70">{minutes} minutes remaining</p>
        </div>
        <Link href="/dashboard/upload" className="rounded-md bg-leaf px-5 py-2.5 font-medium text-onprimary hover:bg-leaf-dark">
          Upload a recording
        </Link>
      </section>

      <section className="mt-6 divide-y divide-line rounded-xl border border-line bg-card">
        {(jobs ?? []).length === 0 && (
          <p className="p-8 text-center text-ink/70">
            No transcripts yet. Upload an audio or video file to get your first one.
          </p>
        )}
        {(jobs ?? []).map((j) => (
          <Link key={j.id} href={`/dashboard/jobs/${j.id}`} className="flex items-center justify-between gap-4 p-4 hover:bg-mist">
            <div className="min-w-0">
              <p className="truncate font-medium">{j.title}</p>
              <p className="text-sm text-ink/60">
                {new Date(j.created_at).toLocaleString()}
                {j.duration_seconds ? ` · ${Math.ceil(j.duration_seconds / 60)} min` : ""}
              </p>
            </div>
            <span className={`shrink-0 rounded-full px-3 py-1 text-sm ${
              j.status === "done" ? "bg-leaf-soft text-leaf-dark"
              : j.status === "failed" ? "bg-red-100 text-red-800" : "bg-flag-soft text-ink"}`}>
              {STATUS[j.status] ?? j.status}
            </span>
          </Link>
        ))}
      </section>
    </main>
  );
}
