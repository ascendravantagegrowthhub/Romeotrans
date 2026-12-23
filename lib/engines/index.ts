import { deepgram } from "./deepgram";
import { assemblyai } from "./assemblyai";
import type { TranscriptionEngine } from "./types";

export const engines: TranscriptionEngine[] = [deepgram, assemblyai];

// Routing lives here. After benchmarking, pick engines per language/audio type.
export function pickEngine(_language: string): TranscriptionEngine {
  return deepgram; // placeholder until benchmark results are in
}
