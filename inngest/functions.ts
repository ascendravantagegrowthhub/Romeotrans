import { inngest } from "./client";
import { createAdminClient } from "@/lib/supabase/admin";
import { pickEngine } from "@/lib/engines";

export const transcribeJob = inngest.createFunction(
  {
    id: "transcribe-job",
    retries: 2,
    onFailure: async ({ event, error }: any) => {
      const jobId = event.data.event.data.jobId;
      await createAdminClient()
        .from("jobs")
        .update({ status: "failed", error: String(error?.message ?? error).slice(0, 500) })
        .eq("id", jobId);
    },
  },
  { event: "job/created" },
  async ({ event, step }) => {
    const { jobId } = event.data as { jobId: string };

    const result = await step.run("transcribe", async () => {
      const admin = createAdminClient();
      await admin.from("jobs").update({ status: "processing" }).eq("id", jobId);

      const { data: job, error } = await admin
        .from("jobs")
        .select("*, glossaries(terms)")
        .eq("id", jobId)
        .single();
      if (error || !job) throw new Error("Job not found");

      const { data: signed, error: signErr } = await admin.storage
        .from("audio")
        .createSignedUrl(job.storage_path, 60 * 60);
      if (signErr || !signed) throw new Error("Could not read uploaded file");

      const engine = pickEngine(job.language);
      const out = await engine.transcribe({
        audioUrl: signed.signedUrl,
        language: job.language,
        glossary: job.glossaries?.terms ?? [],
        diarize: true,
      });

      const speakers: Record<string, string> = {};
      for (const w of out.words) {
        if (w.speaker !== undefined && !(String(w.speaker) in speakers)) {
          speakers[String(w.speaker)] = `Speaker ${Object.keys(speakers).length + 1}`;
        }
      }

      await admin.from("transcripts").upsert({ job_id: jobId, words: out.words, speakers });
      return { userId: job.user_id as string, seconds: out.durationSeconds };
    });

    await step.run("finish", async () => {
      const admin = createAdminClient();
      const { data: p } = await admin.from("profiles").select("credit_seconds").eq("id", result.userId).single();
      const remaining = Math.max(0, (p?.credit_seconds ?? 0) - result.seconds);
      await admin.from("profiles").update({ credit_seconds: remaining }).eq("id", result.userId);
      await admin
        .from("jobs")
        .update({ status: "done", duration_seconds: result.seconds, completed_at: new Date().toISOString() })
        .eq("id", jobId);
    });
  }
);
