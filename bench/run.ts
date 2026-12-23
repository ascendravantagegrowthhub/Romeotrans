/**
 * Benchmark: npx tsx --env-file=.env.local bench/run.ts
 * Data layout: bench/data/<category>/<name>.mp3 (or .wav/.m4a) + <name>.txt (hand-corrected reference)
 */
import fs from "node:fs";
import path from "node:path";
import { engines } from "../lib/engines";

const DATA = path.join(__dirname, "data");
const AUDIO = /\.(mp3|wav|m4a|mp4|ogg|flac)$/i;

const normalize = (s: string) =>
  s.toLowerCase().replace(/[^\p{L}\p{N}\s']/gu, " ").split(/\s+/).filter(Boolean);

// Word error rate = (substitutions + deletions + insertions) / reference words
function wer(ref: string[], hyp: string[]): number {
  const d = Array.from({ length: ref.length + 1 }, (_, i) => [i, ...Array(hyp.length).fill(0)]);
  for (let j = 0; j <= hyp.length; j++) d[0][j] = j;
  for (let i = 1; i <= ref.length; i++)
    for (let j = 1; j <= hyp.length; j++)
      d[i][j] = Math.min(
        d[i - 1][j] + 1,
        d[i][j - 1] + 1,
        d[i - 1][j - 1] + (ref[i - 1] === hyp[j - 1] ? 0 : 1)
      );
  return ref.length ? d[ref.length][hyp.length] / ref.length : 0;
}

async function main() {
  const rows: { category: string; file: string; engine: string; wer: number; refWords: number }[] = [];

  for (const category of fs.readdirSync(DATA)) {
    const dir = path.join(DATA, category);
    if (!fs.statSync(dir).isDirectory()) continue;

    for (const file of fs.readdirSync(dir).filter((f) => AUDIO.test(f))) {
      const refPath = path.join(dir, file.replace(AUDIO, ".txt"));
      if (!fs.existsSync(refPath)) {
        console.warn(`skip ${category}/${file}: no reference .txt`);
        continue;
      }
      const ref = normalize(fs.readFileSync(refPath, "utf8"));
      const audioBuffer = fs.readFileSync(path.join(dir, file));

      for (const engine of engines) {
        try {
          const out = await engine.transcribe({ audioBuffer, language: "en", diarize: false });
          const hyp = normalize(out.words.map((w) => w.text).join(" "));
          const score = wer(ref, hyp);
          rows.push({ category, file, engine: engine.name, wer: score, refWords: ref.length });
          console.log(`${category}/${file} ${engine.name}: WER ${(score * 100).toFixed(1)}%`);
        } catch (e) {
          console.error(`${category}/${file} ${engine.name} failed:`, (e as Error).message);
        }
      }
    }
  }

  // Summary: word-weighted WER per category per engine
  console.log("\n=== SUMMARY (lower is better) ===");
  const keys = [...new Set(rows.map((r) => `${r.category}|${r.engine}`))].sort();
  for (const key of keys) {
    const [category, engine] = key.split("|");
    const rs = rows.filter((r) => r.category === category && r.engine === engine);
    const total = rs.reduce((a, r) => a + r.refWords, 0);
    const weighted = rs.reduce((a, r) => a + r.wer * r.refWords, 0) / total;
    console.log(`${category.padEnd(18)} ${engine.padEnd(18)} ${(weighted * 100).toFixed(1)}%  (${rs.length} files)`);
  }
  fs.writeFileSync(path.join(__dirname, "results.json"), JSON.stringify(rows, null, 2));
}

main();
