import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import PrintButton from "@/components/PrintButton";
import { toParagraphs, speakerName, stamp, type W, type Speakers } from "@/lib/transcript";

export default async function PrintPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: job } = await supabase.from("jobs").select("title, status, created_at").eq("id", id).single();
  if (!job || job.status !== "done") notFound();

  const { data: t } = await supabase.from("transcripts").select("words, speakers").eq("job_id", id).maybeSingle();
  const paras = toParagraphs((t?.words ?? []) as W[]);
  const speakers = (t?.speakers ?? {}) as Speakers;

  // Always a white page with dark text, so the PDF looks right even if the site is in dark mode.
  return (
    <main style={{ background: "#fff", color: "#111", minHeight: "100vh", fontFamily: "Georgia, 'Times New Roman', serif" }}>
      <div className="mx-auto max-w-3xl px-8 py-10">
        <div className="mb-8 flex items-center justify-between gap-4 print:hidden" style={{ fontFamily: "system-ui, sans-serif" }}>
          <p style={{ color: "#555", fontSize: 14 }}>Click the button, then choose “Save as PDF” as the printer.</p>
          <PrintButton />
        </div>
        <h1 style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.2 }}>{job.title}</h1>
        <p style={{ color: "#666", fontSize: 13, marginTop: 6 }}>
          Transcribed with Romeotrans · {new Date(job.created_at).toLocaleDateString()}
        </p>
        <div style={{ marginTop: 28 }}>
          {paras.map((p, i) => (
            <div key={i} style={{ marginBottom: 18, breakInside: "avoid" }}>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 12, fontWeight: 700, color: "#2563EB", marginBottom: 3 }}>
                {speakerName(p, speakers)} · {stamp(p.start)}
              </div>
              <p style={{ fontSize: 16, lineHeight: 1.65 }}>{p.words.map((w) => w.text).join(" ")}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
