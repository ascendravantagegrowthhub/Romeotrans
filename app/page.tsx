import Link from "next/link";

export default function Home() {
  return (
    <main>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <span className="font-display text-2xl font-bold tracking-tight">Romeotrans</span>
        <nav className="flex items-center gap-5 text-sm">
          <Link href="/login" className="hover:underline">Log in</Link>
          <Link href="/login?mode=signup" className="rounded-md bg-ink px-4 py-2 font-medium text-white hover:bg-leaf-dark">
            Get 30 free minutes
          </Link>
        </nav>
      </header>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-10 md:grid-cols-2 md:items-center">
        <div>
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Transcripts you can trust, in the accents you actually hear.
          </h1>
          <p className="mt-6 max-w-md text-lg text-ink/75">
            Upload a recording. Romeotrans labels who spoke, marks the words it isn’t sure about, and
            gives you text you can edit and export.
          </p>
          <div className="mt-8 flex gap-3">
            <Link href="/login?mode=signup" className="rounded-md bg-leaf px-6 py-3 font-medium text-white hover:bg-leaf-dark">
              Transcribe a file
            </Link>
            <Link href="#how" className="rounded-md border border-line bg-white px-6 py-3 font-medium hover:bg-mist">
              See how it works
            </Link>
          </div>
        </div>

        <div className="rounded-xl border border-line bg-white p-6 shadow-sm" aria-label="Example transcript">
          <div className="space-y-5 leading-relaxed">
            <p>
              <span className="mb-1 block text-xs font-semibold text-leaf">Speaker 1 · 00:12</span>
              We moved the clinic from Surulere to{" "}
              <mark className="rounded bg-flag-soft px-1 underline decoration-flag decoration-2 underline-offset-4">Ikorodu</mark>{" "}
              last March, so the referral list changed too.
            </p>
            <p>
              <span className="mb-1 block text-xs font-semibold text-ink/60">Speaker 2 · 00:21</span>
              Right, and Dr. Adeyemi signed off on the new intake form?
            </p>
          </div>
          <p className="mt-6 border-t border-line pt-4 text-sm text-ink/70">
            <mark className="rounded bg-flag-soft px-1">Highlighted</mark> words are ones the model was
            less sure about. Check those first.
          </p>
        </div>
      </section>

      <section id="how" className="border-t border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3">
          <div>
            <h2 className="font-display text-xl font-bold">Add your own words</h2>
            <p className="mt-2 text-ink/75">
              Give it the names, places and jargon in your recording and it listens for them.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold">Built for weak connections</h2>
            <p className="mt-2 text-ink/75">
              Uploads go straight to storage with a progress bar, so a big file doesn’t depend on one fragile request.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold">Pay in naira or dollars</h2>
            <p className="mt-2 text-ink/75">
              Minute-based credits for Nigerian and international customers. Coming soon.
            </p>
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-6xl px-6 py-8 text-sm text-ink/60">
        © {new Date().getFullYear()} Romeotrans
      </footer>
    </main>
  );
}
