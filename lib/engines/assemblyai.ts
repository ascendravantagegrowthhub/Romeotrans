import type { TranscriptionEngine, TranscribeInput, TranscribeResult, Word } from "./types";

const BASE = "https://api.assemblyai.com/v2";
const headers = () => ({ authorization: process.env.ASSEMBLYAI_API_KEY! });
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const assemblyai: TranscriptionEngine = {
  name: "assemblyai",

  async transcribe(input: TranscribeInput): Promise<TranscribeResult> {
    let audioUrl = input.audioUrl;

    if (input.audioBuffer) {
      const up = await fetch(`${BASE}/upload`, {
        method: "POST",
        headers: { ...headers(), "content-type": "application/octet-stream" },
        body: new Uint8Array(input.audioBuffer),
      });
      if (!up.ok) throw new Error(`AssemblyAI upload ${up.status}: ${await up.text()}`);
      audioUrl = (await up.json()).upload_url;
    }

    const create = await fetch(`${BASE}/transcript`, {
      method: "POST",
      headers: { ...headers(), "content-type": "application/json" },
      body: JSON.stringify({
        audio_url: audioUrl,
        language_code: input.language,
        speaker_labels: input.diarize ?? true,
        punctuate: true,
        format_text: true,
        ...(input.glossary?.length
          ? { word_boost: input.glossary, boost_param: "high" }
          : {}),
      }),
    });
    if (!create.ok) throw new Error(`AssemblyAI ${create.status}: ${await create.text()}`);
    const { id } = await create.json();

    // Poll until finished (production: use the webhook instead)
    for (;;) {
      await sleep(3000);
      const poll = await fetch(`${BASE}/transcript/${id}`, { headers: headers() });
      const t = await poll.json();
      if (t.status === "error") throw new Error(`AssemblyAI: ${t.error}`);
      if (t.status === "completed") {
        const words: Word[] = (t.words ?? []).map((w: any) => ({
          text: w.text,
          start: w.start / 1000,
          end: w.end / 1000,
          confidence: w.confidence,
          speaker: w.speaker ? w.speaker.charCodeAt(0) - 65 : undefined,
        }));
        return { words, durationSeconds: Math.ceil(t.audio_duration ?? 0), engine: "assemblyai" };
      }
    }
  },
};
