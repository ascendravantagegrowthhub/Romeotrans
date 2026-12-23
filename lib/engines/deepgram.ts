import type { TranscriptionEngine, TranscribeInput, TranscribeResult, Word } from "./types";

export const deepgram: TranscriptionEngine = {
  name: "deepgram-nova-3",

  async transcribe(input: TranscribeInput): Promise<TranscribeResult> {
    const params = new URLSearchParams({
      model: "nova-3",
      language: input.language,
      smart_format: "true",
      punctuate: "true",
      diarize: String(input.diarize ?? true),
    });
    // Keyterm prompting: boosts names, brands and jargon from the user's glossary
    for (const term of input.glossary ?? []) params.append("keyterm", term);

    const useBytes = !!input.audioBuffer;
    const res = await fetch(`https://api.deepgram.com/v1/listen?${params}`, {
      method: "POST",
      headers: {
        Authorization: `Token ${process.env.DEEPGRAM_API_KEY}`,
        "Content-Type": useBytes ? "application/octet-stream" : "application/json",
      },
      body: useBytes ? new Uint8Array(input.audioBuffer!) : JSON.stringify({ url: input.audioUrl }),
    });

    if (!res.ok) throw new Error(`Deepgram ${res.status}: ${await res.text()}`);
    const data = await res.json();

    const alt = data.results?.channels?.[0]?.alternatives?.[0];
    const words: Word[] = (alt?.words ?? []).map((w: any) => ({
      text: w.punctuated_word ?? w.word,
      start: w.start,
      end: w.end,
      confidence: w.confidence,
      speaker: w.speaker,
    }));

    return {
      words,
      durationSeconds: Math.ceil(data.metadata?.duration ?? 0),
      engine: "deepgram-nova-3",
    };
  },
};
