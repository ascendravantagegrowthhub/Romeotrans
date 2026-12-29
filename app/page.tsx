import Link from "next/link";
import Reveal from "@/components/Reveal";
import ThemeToggle from "@/components/ThemeToggle";
import EmblemHero from "@/components/EmblemHero";

const LINE1 = "We moved the clinic from Surulere to Ikorodu last March, so the referral list changed too.".split(" ");
const LINE2 = "Right, and Dr. Adeyemi signed off on the new intake form?".split(" ");
const FLAGGED = new Set(["Ikorodu"]);
const BARS = Array.from({ length: 44 }, (_, i) => Math.round(24 + Math.abs(Math.sin(i * 1.3)) * 70));
const USES = ["Journalists", "Researchers", "Churches", "Call centres", "Law firms", "Students", "Podcasters", "NGOs", "Clinics"];

const STEPS = [
  ["01", "Upload", "Drop in an audio or video file. It goes straight to secure storage with a live progress bar."],
  ["02", "We transcribe", "Speakers are labelled and every word gets a confidence score, with your own names and terms boosted."],
  ["03", "Review and export", "Check the highlighted words, fix them in the editor, and export to Word, PDF or subtitles."],
];

const FEATURES = [
  ["Confidence you can see", "Words the model is unsure about are highlighted, so you review minutes of text, not hours."],
  ["Your vocabulary, respected", "Add names, places and jargon before you start and Romeotrans listens for them."],
  ["Speaker labels", "Know who said what in interviews, meetings and calls, with timestamps."],
  ["Made for weak connections", "Direct-to-storage uploads and clear progress, so a big file isn’t one fragile request."],
  ["Naira and dollars", "Pay-as-you-go minute packs for Nigerian and international customers."],
  ["Your data, your control", "Private storage, and a delete button built to meet NDPA and GDPR expectations."],
];

function Words({ words, start }: { words: string[]; start: number }) {
  return (
    <>
      {words.map((w, i) => {
        const clean = w.replace(/[^A-Za-z]/g, "");
        return (
          <span key={i} className={FLAGGED.has(clean) ? "flag-word" : "word"} style={{ animationDelay: `${start + i * 90}ms` }}>
            {w}
          </span>
        );
      })}
    </>
  );
}

export default function Home() {
  return (
    <main className="bg-mist text-ink">
      <header className="sticky top-0 z-30 border-b border-line bg-mist/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight">
            <img src="/logo-mark.png" alt="" width={36} height={36} className="rounded-lg" />
            <span>Romeo<span className="text-primary">trans</span></span>
          </span>
          <nav className="flex items-center gap-4 text-sm">
            <a href="#how" className="hidden text-muted hover:text-ink sm:block">How it works</a>
            <a href="#features" className="hidden text-muted hover:text-ink sm:block">Features</a>
            <ThemeToggle />
            <Link href="/login" className="text-muted hover:text-ink">Log in</Link>
            <Link href="/login?mode=signup" className="rounded-full bg-primary px-5 py-2 font-semibold text-onprimary transition hover:bg-primary-hover">
              Start free
            </Link>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="grid-bg absolute inset-0" aria-hidden />
        <div className="anim-float absolute -left-32 top-10 h-96 w-96 rounded-full bg-primary/20 blur-3xl" aria-hidden />
        <div className="anim-float absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl" style={{ animationDelay: "-4s" }} aria-hidden />

        <div className="relative mx-auto grid max-w-6xl gap-14 px-6 pb-24 pt-16 md:grid-cols-2 md:items-center md:pt-24">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-1.5 text-sm text-muted">
              <span className="h-2 w-2 rounded-full bg-primary" /> Built for Nigerian and international voices
            </p>
            <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
              Every word, <span className="text-primary">accounted for.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
              Turn recordings into accurate, editable transcripts, and see exactly which words to double-check.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/login?mode=signup" className="rounded-full bg-primary px-7 py-3.5 font-semibold text-onprimary transition hover:bg-primary-hover">
                Get 30 free minutes
              </Link>
              <a href="#how" className="rounded-full border border-line bg-card px-7 py-3.5 font-medium transition hover:border-primary">
                See how it works
              </a>
            </div>
            <p className="mt-4 text-sm text-muted">No card needed to start.</p>
          </div>

          <EmblemHero />
        </div>
      </section>

      {/* LIVE DEMO */}
      <section className="mx-auto max-w-3xl px-6 py-20">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold md:text-4xl">Watch a transcript appear.</h2>
          <p className="mx-auto mt-3 max-w-md text-center text-muted">Speakers are separated, and the words the model is unsure about are flagged for you.</p>
        </Reveal>
        <Reveal className="mt-10" delay={120}>
          <div className="rounded-2xl border border-line bg-card p-6 shadow-xl shadow-primary/10" aria-label="Example transcript">
            <div className="flex h-16 items-center justify-between gap-[3px]" aria-hidden>
              {BARS.map((h, i) => (
                <span key={i} className="wave-bar w-full rounded-full bg-gradient-to-t from-primary/30 to-primary"
                  style={{ height: `${h}%`, animationDelay: `${i * 60}ms` }} />
              ))}
            </div>
            <div className="mt-6 space-y-5 text-[17px] leading-relaxed">
              <p>
                <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-primary">Speaker 1 · 00:12</span>
                <Words words={LINE1} start={300} />
              </p>
              <p>
                <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">Speaker 2 · 00:21</span>
                <Words words={LINE2} start={1900} />
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-4 text-xs text-muted">
              <span className="rounded-full bg-mist px-3 py-1">2 speakers</span>
              <span className="rounded-full bg-flag-soft px-3 py-1 text-flag-text">1 word to check</span>
              <span className="rounded-full bg-mist px-3 py-1">Ready to export</span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* USE CASE STRIP */}
      <section className="marquee overflow-hidden border-y border-line bg-card py-5" aria-label="Who uses Romeotrans">
        <div className="marquee-track gap-12 font-display text-lg text-muted">
          {[...USES, ...USES].map((u, i) => (
            <span key={i} className="flex items-center gap-12">{u}<span className="text-primary">✦</span></span>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <h2 className="font-display text-4xl font-bold md:text-5xl">From recording to transcript in three steps.</h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 120}>
              <div className="h-full rounded-2xl border border-line bg-card p-7 transition hover:-translate-y-1 hover:border-primary">
                <span className="font-display text-4xl text-primary">{n}</span>
                <h3 className="mt-4 text-xl font-semibold">{t}</h3>
                <p className="mt-2 leading-relaxed text-muted">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="border-t border-line bg-card">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Reveal>
            <h2 className="font-display text-4xl font-bold md:text-5xl">Built for accuracy you can check.</h2>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(([t, d], i) => (
              <Reveal key={t} delay={(i % 3) * 100}>
                <div className="h-full rounded-2xl border border-line bg-mist p-7 transition hover:-translate-y-1 hover:border-primary">
                  <span className="mb-4 block h-1 w-10 rounded-full bg-primary" />
                  <h3 className="text-lg font-semibold">{t}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <div className="rounded-3xl bg-primary p-10 text-center text-onprimary md:p-16">
            <h2 className="font-display text-4xl font-bold md:text-5xl">Try it on a real recording.</h2>
            <p className="mx-auto mt-4 max-w-md opacity-85">Your first 30 minutes are free, with speaker labels and confidence highlights included.</p>
            <Link href="/login?mode=signup" className="mt-8 inline-block rounded-full bg-card px-8 py-3.5 font-semibold text-ink transition hover:opacity-90">
              Create your free account
            </Link>
          </div>
        </Reveal>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-muted">© {new Date().getFullYear()} Romeotrans</div>
      </footer>
    </main>
  );
}
