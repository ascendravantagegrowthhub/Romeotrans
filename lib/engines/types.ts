export interface Word {
  text: string;
  start: number;       // seconds
  end: number;
  confidence: number;  // 0..1
  speaker?: number;
}

export interface TranscribeInput {
  audioUrl?: string;   // short-lived signed URL (production)
  audioBuffer?: Buffer; // raw bytes (benchmarking)
  language: string;    // "en", "yo", "ha", ...
  glossary?: string[];
  diarize?: boolean;
}

export interface TranscribeResult {
  words: Word[];
  durationSeconds: number;
  engine: string;
}

export interface TranscriptionEngine {
  name: string;
  transcribe(input: TranscribeInput): Promise<TranscribeResult>;
}
