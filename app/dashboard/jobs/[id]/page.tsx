import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AutoRefresh from "@/components/AutoRefresh";

type W = { text: string; start: number; end: number; confidence: number; speaker?: number };

const LOW = 0.6; // words below this confidence are highlighted

const stamp = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default async function JobPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: job } = await supabase.from("jobs").select("*").eq("id", id).single();
  if (!job) notFound();

  const { data: t } = await supabase.from("transcripts").select("words, speakers").eq("job_id", id).maybeSingle();

  // Group consecutive words by speaker into paragraphs
  const paragraphs: { speaker?: number; start: number; words: W[] }[] = [];
  for (const w of (t?.words ?? []) as W[]) {
    const last = paragraphs[paragraphs.length - 1];
    if (last && last.speaker === w.speaker) last.words.push(w);
    else paragraphs.push({ speaker: w.speaker, start: w.start, words: [w] });
  }
  const speakers = (t?.speakers ?? {}) as Record<string, string>;
  const running = job.status === "queued" || job.status === "processing";

  return (
    <main className="mx-auto max-w-3xl px-6 py-8">
      <AutoRefresh active={running} />
      <Link href="/dashboard" className="text-sm underline">Back to your transcripts</Link>
      <h1 className="mt-4 font-display text-3xl font-bold">{job.title}</h1>

      {running && (
        <p role="status" className="mt-6 rounded-md bg-flag-soft p-4">
          {job.status === "queued" ? "Waiting to start…" : "Transcribing your recording…"} This page updates by itself.
        </p>
      )}
      {job.status === "failed" && (
        <p role="alert" className="mt-6 rounded-md bg-red-100 p-4 text-red-900">
          Transcription failed. {job.error} Your minutes were not used.
        </p>
      )}

      {job.status === "done" && (
        <>
          <p className="mt-2 text-sm text-ink/70">
            <mark className="rounded bg-flag-soft px-1">Highlighted</mark> words are lower confidence. Check them first.
          </p>
          <article className="mt-6 space-y-6 rounded-xl border border-line bg-white p-6 leading-relaxed">
            {paragraphs.map((p, i) => (
              <p key={i}>
                <span className="mb-1 block text-xs font-semibold text-leaf">
                  {p.speaker !== undefined ? speakers[String(p.speaker)] ?? `Speaker ${p.speaker + 1}` : "Transcript"} · {stamp(p.start)}
                </span>
                {p.words.map((w, j) => (
                  <span key={j}>
                    {w.confidence < LOW ? (
                      <mark className="rounded bg-flag-soft px-0.5 underline decoration-flag decoration-2 underline-offset-4">{w.text}</mark>
                    ) : w.text}{" "}
                  </span>
                ))}
              </p>
            ))}
          </article>
          <p className="mt-4 text-sm text-ink/60">The editor and exports (TXT, DOCX, PDF, SRT) come next.</p>
        </>
      )}
    </main>
  );
}
