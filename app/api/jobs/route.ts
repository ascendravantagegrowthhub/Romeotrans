import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { inngest } from "@/inngest/client";

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });

    const { title, path, language, glossary } = await request.json();

    // The path must live in this user's folder
    if (typeof path !== "string" || !path.startsWith(`${user.id}/`)) {
      return NextResponse.json({ error: "Invalid file path" }, { status: 400 });
    }

    const { data: profile } = await supabase.from("profiles").select("credit_seconds").single();
    if (!profile || profile.credit_seconds <= 0) {
      return NextResponse.json({ error: "You are out of transcription minutes." }, { status: 402 });
    }

    let glossaryId: string | null = null;
    const terms: string[] = Array.isArray(glossary) ? glossary.slice(0, 100) : [];
    if (terms.length) {
      const { data: g } = await supabase
        .from("glossaries")
        .insert({ user_id: user.id, name: `${title} terms`, terms })
        .select("id")
        .single();
      glossaryId = g?.id ?? null;
    }

    const { data: job, error } = await supabase
      .from("jobs")
      .insert({
        user_id: user.id,
        title: String(title || "Untitled").slice(0, 200),
        storage_path: path,
        language: language || "en",
        glossary_id: glossaryId,
        status: "queued",
      })
      .select("id")
      .single();

    if (error || !job) {
      return NextResponse.json({ error: error?.message ?? "Could not create job" }, { status: 500 });
    }

    try {
      await inngest.send({ name: "job/created", data: { jobId: job.id } });
    } catch {
      await supabase
        .from("jobs")
        .update({ status: "failed", error: "The transcription worker (Inngest) is not connected yet." })
        .eq("id", job.id);
      return NextResponse.json(
        { error: "Your file uploaded, but the transcription worker (Inngest) is not connected yet." },
        { status: 503 }
      );
    }

    return NextResponse.json({ id: job.id });
  } catch (e) {
    return NextResponse.json({ error: `Server error: ${(e as Error).message}` }, { status: 500 });
  }
}
