import { NextResponse } from "next/server";
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from "docx";
import { createClient } from "@/lib/supabase/server";
import { toParagraphs, speakerName, stamp, toText, toSrt, toVtt, type W, type Speakers } from "@/lib/transcript";

const BOM = "\uFEFF"; // lets Windows Notepad show tone marks and dotted letters correctly

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const url = new URL(request.url);
    const format = url.searchParams.get("format") ?? "docx";
    const marks = url.searchParams.get("marks") === "1";

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });

    const { data: job } = await supabase.from("jobs").select("title, status").eq("id", id).single();
    if (!job || job.status !== "done") return NextResponse.json({ error: "Transcript not ready" }, { status: 404 });

    const { data: t } = await supabase.from("transcripts").select("words, speakers").eq("job_id", id).maybeSingle();
    const words = (t?.words ?? []) as W[];
    const speakers = (t?.speakers ?? {}) as Speakers;
    const paras = toParagraphs(words);

    const base = String(job.title).replace(/[^\w\- ]+/g, "").trim().slice(0, 60) || "transcript";
    const headers = (type: string, ext: string) => ({
      "Content-Type": type,
      "Content-Disposition": `attachment; filename="${base}.${ext}"`,
      "Cache-Control": "private, no-store",
    });

    if (format === "txt") {
      return new NextResponse(BOM + toText(job.title, paras, speakers), { headers: headers("text/plain; charset=utf-8", "txt") });
    }
    if (format === "srt") {
      return new NextResponse(BOM + toSrt(words), { headers: headers("application/x-subrip; charset=utf-8", "srt") });
    }
    if (format === "vtt") {
      return new NextResponse(toVtt(words), { headers: headers("text/vtt; charset=utf-8", "vtt") });
    }

    // Word document
    const children: Paragraph[] = [
      new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun(job.title)] }),
    ];
    for (const p of paras) {
      children.push(
        new Paragraph({
          spacing: { before: 240, after: 60 },
          children: [new TextRun({ text: `${speakerName(p, speakers)}  ·  ${stamp(p.start)}`, bold: true, color: "2563EB", size: 20 })],
        })
      );
      children.push(
        new Paragraph({
          spacing: { line: 320 },
          children: p.words.map(
            (w) => new TextRun({ text: w.text + " ", highlight: marks && w.confidence < 0.6 ? "yellow" : undefined })
          ),
        })
      );
    }
    const doc = new Document({
      creator: "Romeotrans",
      title: job.title,
      styles: { default: { document: { run: { font: "Calibri", size: 24 } } } },
      sections: [{ children }],
    });
    const buf = await Packer.toBuffer(doc);
    return new NextResponse(buf as unknown as BodyInit, {
      headers: headers("application/vnd.openxmlformats-officedocument.wordprocessingml.document", "docx"),
    });
  } catch (e) {
    return NextResponse.json({ error: `Export failed: ${(e as Error).message}` }, { status: 500 });
  }
}
