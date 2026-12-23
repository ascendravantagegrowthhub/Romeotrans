import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AutoRefresh from "@/components/AutoRefresh";
import { toParagraphs, speakerName, stamp, type W, type Speakers } from "@/lib/transcript";

const LOW = 0.6; // words below this confidence are highlighted

export default async function JobPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: job } = await supabase.from("jobs").select("*").eq("id", id).single();
  if (!job) notFound();

  const { data: t } = await supabase.from("transcripts").select("words, speakers").eq("job_id", id).maybeSingle();
  const paragraphs = toParagraphs((t?.words ?? []) as W[]);
  const speakers = (t?.speakers ?? {}) as Speakers;
  const running = job.status === "queued" || job.status === "processing";
  const btn = "rounded-full border border-line bg-card px-4 py-2 text-sm font-medium transition hover:border-primary";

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
          <section className="mt-6" aria-label="Download">
            <p className="mb-2 text-sm font-semibold text-muted">Download</p>
            <div className="flex flex-wrap gap-2">
              <a className={btn} href={`/api/jobs/${id}/export?format=docx`}>Word (.docx)</a>
              <Link className={btn} href={`/dashboard/jobs/${id}/print`} target="_blank">PDF</Link>
              <a className={btn} href={`/api/jobs/${id}/export?format=txt`}>Text</a>
              <a className={btn} href={`/api/jobs/${id}/export?format=srt`}>Subtitles (.srt)</a>
              <a className={btn} href={`/api/jobs/${id}/export?format=vtt`}>Subtitles (.vtt)</a>
              <a className={btn} href={`/api/jobs/${id}/export?format=docx&marks=1`}>Word, with doubtful words marked</a>
            </div>
          </section>

          <p className="mt-6 text-sm text-muted">
            <mark className="rounded bg-flag-soft px-1">Highlighted</mark> words are lower confidence. Check them first.
          </p>
          <article className="mt-3 space-y-6 rounded-xl border border-line bg-card p-6 leading-relaxed">
            {paragraphs.map((p, i) => (
              <p key={i}>
                <span className="mb-1 block text-xs font-semibold text-primary">
                  {speakerName(p, speakers)} · {stamp(p.start)}
                </span>
                {p.words.map((w, j) => (
                  <span key={j}>
                    {w.confidence < LOW ? (
                      <mark className="rounded bg-flag-soft px-0.5 underline decoration-flag decoration-2 underline-offset-4">{w.text}</mark>
                    ) : (
                      w.text
                    )}{" "}
                  </span>
                ))}
              </p>
            ))}
          </article>
        </>
      )}
    </main>
  );
}
