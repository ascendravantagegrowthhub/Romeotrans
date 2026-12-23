export type W = { text: string; start: number; end: number; confidence: number; speaker?: number };
export type Para = { speaker?: number; start: number; words: W[] };
export type Speakers = Record<string, string>;

// Group consecutive words by speaker into paragraphs
export function toParagraphs(words: W[]): Para[] {
  const out: Para[] = [];
  for (const w of words) {
    const last = out[out.length - 1];
    if (last && last.speaker === w.speaker) last.words.push(w);
    else out.push({ speaker: w.speaker, start: w.start, words: [w] });
  }
  return out;
}

export function speakerName(p: Para, speakers: Speakers): string {
  if (p.speaker === undefined) return "Transcript";
  return speakers[String(p.speaker)] ?? `Speaker ${p.speaker + 1}`;
}

export function stamp(sec: number): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

export function toText(title: string, paras: Para[], speakers: Speakers): string {
  const lines: string[] = [title, ""];
  for (const p of paras) {
    lines.push(`${speakerName(p, speakers)} [${stamp(p.start)}]`);
    lines.push(p.words.map((w) => w.text).join(" "));
    lines.push("");
  }
  return lines.join("\n");
}

function cues(words: W[]) {
  const out: { start: number; end: number; text: string }[] = [];
  let cur: W[] = [];
  const flush = () => {
    if (!cur.length) return;
    out.push({ start: cur[0].start, end: cur[cur.length - 1].end, text: cur.map((w) => w.text).join(" ") });
    cur = [];
  };
  for (const w of words) {
    cur.push(w);
    if (cur.length >= 12 || w.end - cur[0].start >= 5 || /[.?!]$/.test(w.text)) flush();
  }
  flush();
  return out;
}

function ts(sec: number, sep: string): string {
  const ms = Math.round(sec * 1000);
  const p = (n: number, l = 2) => String(n).padStart(l, "0");
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return `${p(h)}:${p(m)}:${p(s)}${sep}${p(ms % 1000, 3)}`;
}

export function toSrt(words: W[]): string {
  return cues(words)
    .map((c, i) => `${i + 1}\n${ts(c.start, ",")} --> ${ts(c.end, ",")}\n${c.text}\n`)
    .join("\n");
}

export function toVtt(words: W[]): string {
  return "WEBVTT\n\n" + cues(words).map((c) => `${ts(c.start, ".")} --> ${ts(c.end, ".")}\n${c.text}\n`).join("\n");
}
