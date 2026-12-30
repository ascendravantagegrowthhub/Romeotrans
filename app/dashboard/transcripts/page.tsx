import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import AutoRefresh from "@/components/AutoRefresh";
import JobList, { type JobRow } from "@/components/JobList";

export default async function Transcripts() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("jobs")
    .select("id, title, status, duration_seconds, created_at")
    .order("created_at", { ascending: false })
    .limit(200);
  const jobs = (data ?? []) as JobRow[];
  const running = jobs.some((j) => j.status === "queued" || j.status === "processing");

  return (
    <main className="mx-auto max-w-4xl px-6 py-8">
      <AutoRefresh active={running} />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-3xl font-bold">Transcripts</h1>
        <Link href="/dashboard/upload" className="rounded-full bg-primary px-5 py-2.5 font-semibold text-onprimary transition hover:bg-primary-hover">Upload a recording</Link>
      </div>
      <section className="mt-6 overflow-hidden rounded-2xl border border-line bg-card">
        <JobList jobs={jobs} empty="Nothing here yet. Your finished transcripts will appear in this list." />
      </section>
    </main>
  );
}
