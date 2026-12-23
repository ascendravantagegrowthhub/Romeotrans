"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const MAX_MB = 50; // Supabase free plan limit per file. Raise on a paid plan.

const LANGUAGES = [
  ["en", "English (all accents)"],
  ["fr", "French"],
  ["es", "Spanish"],
  ["pt", "Portuguese"],
  ["de", "German"],
];

function uploadWithProgress(url: string, file: File, onProgress: (pct: number) => void): Promise<void> {
  return new Promise((resolve, reject) => {
    const form = new FormData();
    form.append("cacheControl", "3600");
    form.append("", file); // field name Supabase's signed upload endpoint expects
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", url);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error(`Upload failed (${xhr.status})`)));
    xhr.onerror = () => reject(new Error("Network error. Check your connection and try again."));
    xhr.send(form);
  });
}

export default function UploadPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("en");
  const [terms, setTerms] = useState("");
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    setError(null);

    if (file.size > MAX_MB * 1024 * 1024) {
      setError(`This file is larger than ${MAX_MB} MB. Compress it or split it into parts.`);
      return;
    }

    try {
      setProgress(0);
      const urlRes = await fetch("/api/upload-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filename: file.name }),
      });
      const urlData = await urlRes.json();
      if (!urlRes.ok) throw new Error(urlData.error);

      await uploadWithProgress(urlData.signedUrl, file, setProgress);

      const glossary = terms.split(/[\n,]/).map((t) => t.trim()).filter(Boolean);
      const jobRes = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title || file.name, path: urlData.path, language, glossary }),
      });
      const job = await jobRes.json();
      if (!jobRes.ok) throw new Error(job.error);

      router.push(`/dashboard/jobs/${job.id}`);
    } catch (err) {
      setError((err as Error).message);
      setProgress(null);
    }
  }

  const uploading = progress !== null;

  return (
    <main className="mx-auto max-w-xl px-6 py-8">
      <Link href="/dashboard" className="text-sm underline">Back to your transcripts</Link>
      <h1 className="mt-4 font-display text-3xl font-bold">Upload a recording</h1>

      <form onSubmit={submit} className="mt-6 space-y-5 rounded-xl border border-line bg-card p-6">
        <label className="block text-sm font-medium">
          Audio or video file
          <input type="file" accept="audio/*,video/*" required disabled={uploading}
            onChange={(e) => { const f = e.target.files?.[0] ?? null; setFile(f); if (f && !title) setTitle(f.name.replace(/\.[^.]+$/, "")); }}
            className="mt-1 block w-full text-sm" />
          <span className="mt-1 block text-xs text-ink/60">Up to {MAX_MB} MB. MP3, WAV, M4A, MP4 and more.</span>
        </label>

        <label className="block text-sm font-medium">
          Title
          <input value={title} onChange={(e) => setTitle(e.target.value)} disabled={uploading}
            className="mt-1 w-full rounded-md border border-line px-3 py-2" />
        </label>

        <label className="block text-sm font-medium">
          Language
          <select value={language} onChange={(e) => setLanguage(e.target.value)} disabled={uploading}
            className="mt-1 w-full rounded-md border border-line bg-card px-3 py-2">
            {LANGUAGES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
          <span className="mt-1 block text-xs text-ink/60">Yoruba, Igbo, Hausa and Pidgin are coming once we have tested them.</span>
        </label>

        <label className="block text-sm font-medium">
          Names and special words
          <textarea value={terms} onChange={(e) => setTerms(e.target.value)} disabled={uploading} rows={3}
            placeholder="Adeyemi, Ikorodu, Paystack"
            className="mt-1 w-full rounded-md border border-line px-3 py-2" />
          <span className="mt-1 block text-xs text-ink/60">Separate with commas or new lines. Helps with names, places and jargon.</span>
        </label>

        {uploading && (
          <div>
            <div className="h-2 overflow-hidden rounded-full bg-mist" role="progressbar" aria-valuenow={progress ?? 0} aria-valuemin={0} aria-valuemax={100}>
              <div className="h-full bg-leaf transition-all" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-1 text-sm text-ink/70">{progress === 100 ? "Starting transcription…" : `Uploading… ${progress}%`}</p>
          </div>
        )}
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

        <button disabled={!file || uploading} className="w-full rounded-md bg-leaf py-2.5 font-medium text-onprimary hover:bg-leaf-dark disabled:opacity-60">
          Upload and transcribe
        </button>
      </form>
    </main>
  );
}
