"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

function AuthForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [mode, setMode] = useState<"login" | "signup">(params.get("mode") === "signup" ? "signup" : "login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setNotice(null);
    const supabase = createClient();

    if (mode === "signup") {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${location.origin}/auth/callback` },
      });
      if (error) setError(error.message);
      else if (data.session) router.push("/dashboard");
      else setNotice("Check your email for a confirmation link, then log in.");
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setError(error.message);
      else {
        router.push("/dashboard");
        router.refresh();
      }
    }
    setBusy(false);
  }

  return (
    <div className="w-full max-w-sm rounded-xl border border-line bg-card p-8 shadow-sm">
      <h1 className="font-display text-2xl font-bold">{mode === "signup" ? "Create your account" : "Log in"}</h1>
      {mode === "signup" && <p className="mt-1 text-sm text-ink/70">You get 30 free minutes of transcription.</p>}

      <form onSubmit={submit} className="mt-6 space-y-4">
        <label className="block text-sm font-medium">
          Email
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-md border border-line px-3 py-2" autoComplete="email" />
        </label>
        <label className="block text-sm font-medium">
          Password
          <input type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-md border border-line px-3 py-2"
            autoComplete={mode === "signup" ? "new-password" : "current-password"} />
        </label>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        {notice && <p role="status" className="text-sm text-leaf-dark">{notice}</p>}
        <button disabled={busy} className="w-full rounded-md bg-leaf py-2.5 font-medium text-onprimary hover:bg-leaf-dark disabled:opacity-60">
          {busy ? "Please wait…" : mode === "signup" ? "Create account" : "Log in"}
        </button>
      </form>

      <button onClick={() => { setMode(mode === "signup" ? "login" : "signup"); setError(null); setNotice(null); }}
        className="mt-5 text-sm text-ink/70 underline">
        {mode === "signup" ? "Already have an account? Log in" : "New here? Create an account"}
      </button>
    </div>
  );
}

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6">
      <Link href="/" className="font-display text-2xl font-bold">Romeotrans</Link>
      <Suspense><AuthForm /></Suspense>
    </main>
  );
}
