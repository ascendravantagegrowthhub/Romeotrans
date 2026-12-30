import Link from "next/link";
import Reveal from "@/components/Reveal";
import ThemeToggle from "@/components/ThemeToggle";
import EmblemHero from "@/components/EmblemHero";
import SiteFooter from "@/components/SiteFooter";
import Styles3D from "@/components/Styles3D";
import Glyph from "@/components/Glyph";

const LINE1 = "We moved the clinic from Surulere to Ikorodu last March, so the referral list changed too.".split(" ");
const LINE2 = "Right, and Dr. Adeyemi signed off on the new intake form?".split(" ");
const FLAGGED = new Set(["Ikorodu"]);
const BARS = Array.from({ length: 44 }, (_, i) => Math.round(24 + Math.abs(Math.sin(i * 1.3)) * 70));
const USES = ["Journalists", "Researchers", "Churches", "Call centres", "Law firms", "Students", "Podcasters", "NGOs", "Clinics"];

const STEPS = [
  ["01", "Upload", "Drop in an audio or video file. It goes straight to secure storage with a live progress bar."],
  ["02", "We transcribe", "Speakers are labelled and every word gets a confidence score, with your own names and terms boosted."],
  ["03", "Review and download", "Check the highlighted words, then download your transcript as Word, PDF, text or subtitles."],
];

const BENTO = [
  { i: "spark", t: "Confidence you can see", d: "Words the model is unsure about are highlighted, so you review minutes of text, not hours.", span: "md:col-span-4", demo: true },
  { i: "users", t: "Speaker labels", d: "Know who said what, with timestamps.", span: "md:col-span-2" },
  { i: "mic", t: "Your vocabulary, respected", d: "Add names, places and jargon and the engine listens for them first.", span: "md:col-span-2" },
  { i: "bolt", t: "Made for weak connections", d: "Direct-to-storage uploads with a clear progress bar.", span: "md:col-span-2" },
  { i: "globe", t: "Naira and dollars", d: "Minute packs for Nigerian and international customers.", span: "md:col-span-2", soon: true },
  { i: "doc", t: "Word, PDF and subtitles", d: "Download your transcript as a Word file, a PDF, plain text or .srt and .vtt subtitles.", span: "md:col-span-3" },
  { i: "shield", t: "Private by design", d: "Recordings sit in private storage tied to your account, with data rules built in from the start.", span: "md:col-span-3" },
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
      <Styles3D />
      <header className="sticky top-0 z-30 border-b border-line bg-mist/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight">
            <img src="/logo-mark.png" alt="" width={36} height={36} className="rounded-lg" />
            <span>Romeo<span className="text-primary">trans</span></span>
          </span>
          <nav className="flex items-center gap-4 text-sm">
            <a href="#features" className="hidden text-muted hover:text-ink sm:block">Features</a>
            <a href="#how" className="hidden text-muted hover:text-ink sm:block">How it works</a>
            <Link href="/languages" className="hidden text-muted hover:text-ink sm:block">Languages</Link>
            <Link href="/pricing" className="hidden text-muted hover:text-ink sm:block">Pricing</Link>
            <ThemeToggle />
            <Link href="/login" className="text-muted hover:text-ink">Log in</Link>
            <Link href="/login?mode=signup" className="rounded-full bg-primary px-5 py-2 font-semibold text-onprimary transition hover:bg-primary-hover">Start free</Link>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="hero-bg" aria-hidden>
          <img src="/hero-team.webp" alt="" width={900} height={900} />
        </div>
        <div className="anim-float absolute -left-32 top-10 h-96 w-96 rounded-full bg-primary/20 blur-3xl" aria-hidden />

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
              <Link href="/login?mode=signup" className="rounded-full bg-primary px-7 py-3.5 font-semibold text-onprimary shadow-lg shadow-primary/30 transition hover:bg-primary-hover">Get 30 free minutes</Link>
              <a href="#how" className="rounded-full border border-line bg-card px-7 py-3.5 font-medium transition hover:border-primary">See how it works</a>
            </div>
            <p className="mt-4 text-sm text-muted">No card needed to start.</p>
          </div>
          <EmblemHero />
        </div>
      </section>

      {/* USE CASE STRIP */}
      <section className="marquee overflow-hidden border-y border-line bg-card py-5" aria-label="Who uses Romeotrans">
        <div className="marquee-track gap-12 font-display text-lg text-muted">
          {[...USES, ...USES].map((u, i) => (
            <span key={i} className="flex items-center gap-12">{u}<span className="text-primary">✦</span></span>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Features</p>
          <h2 className="mt-2 max-w-2xl font-display text-4xl font-bold md:text-5xl">Built for accuracy you can check.</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-6">
          {BENTO.map((b, i) => (
            <Reveal key={b.t} delay={(i % 3) * 90} className={b.span}>
              <div className="card3d h-full rounded-3xl border border-line bg-card p-7 hover:border-primary">
                <div className="flex items-start justify-between">
                  <span className="icon3d"><Glyph name={b.i} /></span>
                  {b.soon && <span className="rounded-full bg-flag-soft px-3 py-1 text-xs font-semibold text-flag-text">Coming soon</span>}
                </div>
                <h3 className="mt-5 text-xl font-semibold">{b.t}</h3>
                <p className="mt-2 leading-relaxed text-muted">{b.d}</p>
                {b.demo && (
                  <p className="mt-5 rounded-xl bg-mist p-4 text-[15px] leading-relaxed">
                    We moved the clinic to <mark className="rounded bg-flag-soft px-1 text-flag-text underline decoration-flag decoration-2 underline-offset-4">Ikorodu</mark> last March.
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3D SHOWCASE */}
      <section className="overflow-hidden border-y border-line bg-card">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-24 md:grid-cols-2">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">One workspace</p>
            <h2 className="mt-2 font-display text-4xl font-bold md:text-5xl">From raw audio to a finished document.</h2>
            <ul className="mt-8 space-y-4 text-lg">
              {["Upload once, with progress you can trust", "Read it with speakers and timestamps", "Download it in the format you need"].map((t) => (
                <li key={t} className="flex items-center gap-3"><span className="icon3d !h-8 !w-8 !rounded-lg"><Glyph name="spark" size={16} /></span>{t}</li>
              ))}
            </ul>
          </Reveal>
          <div className="iso-scene" aria-hidden>
            <div className="iso">
              <div className="iso-layer l1">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Audio · interview.m4a</p>
                <div className="mt-5 flex h-24 items-end gap-[4px]">
                  {BARS.slice(0, 32).map((h, i) => <span key={i} className="w-full rounded-full bg-primary/70" style={{ height: `${h}%` }} />)}
                </div>
              </div>
              <div className="iso-layer l2">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">Speaker 1 · 00:12</p>
                <p className="mt-2 text-sm leading-relaxed">We moved the clinic to <mark className="rounded bg-flag-soft px-1 text-flag-text">Ikorodu</mark> last March, so the list changed.</p>
              </div>
              <div className="iso-layer l3">
                <p className="text-xs font-semibold uppercase tracking-wider opacity-80">Download</p>
                <p className="mt-2 font-display text-xl font-bold">Word · PDF · SRT</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE DEMO */}
      <section className="mx-auto max-w-3xl px-6 py-24">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold md:text-4xl">Watch a transcript appear.</h2>
          <p className="mx-auto mt-3 max-w-md text-center text-muted">Speakers are separated, and the words the model is unsure about are flagged for you.</p>
        </Reveal>
        <Reveal className="mt-10" delay={120}>
          <div className="rounded-2xl border border-line bg-card p-6 shadow-xl shadow-primary/10" aria-label="Example transcript">
            <div className="flex h-16 items-center justify-between gap-[3px]" aria-hidden>
              {BARS.map((h, i) => (
                <span key={i} className="wave-bar w-full rounded-full bg-gradient-to-t from-primary/30 to-primary" style={{ height: `${h}%`, animationDelay: `${i * 60}ms` }} />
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
              <span className="rounded-full bg-mist px-3 py-1">Ready to download</span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="border-t border-line bg-card">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Reveal><h2 className="font-display text-4xl font-bold md:text-5xl">Three steps. That is all.</h2></Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map(([n, t, d], i) => (
              <Reveal key={n} delay={i * 120}>
                <div className="card3d h-full rounded-3xl border border-line bg-mist p-8 hover:border-primary">
                  <span className="icon3d font-display text-xl font-bold">{n}</span>
                  <h3 className="mt-5 text-xl font-semibold">{t}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LANGUAGES TEASER */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <div className="rounded-3xl border border-line bg-card p-10 md:p-14">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="max-w-md">
                <h2 className="font-display text-3xl font-bold md:text-4xl">Nigerian languages are on the way.</h2>
                <p className="mt-3 text-muted">English in every accent works today. Yoruba, Igbo, Hausa and Pidgin are being prepared.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Yoruba", "Igbo", "Hausa", "Pidgin"].map((l) => (
                  <span key={l} className="rounded-full bg-flag-soft px-4 py-2 font-semibold text-flag-text">{l} · soon</span>
                ))}
              </div>
            </div>
            <Link href="/languages" className="mt-6 inline-block font-semibold text-primary hover:underline">See the language plan</Link>
          </div>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-primary p-10 text-center text-onprimary md:p-16" style={{ perspective: "900px" }}>
            <div className="ring3d left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 !border-white/30" aria-hidden />
            <div className="relative">
              <h2 className="font-display text-4xl font-bold md:text-5xl">Try it on a real recording.</h2>
              <p className="mx-auto mt-4 max-w-md opacity-85">Your first 30 minutes are free, with speaker labels and confidence highlights included.</p>
              <Link href="/login?mode=signup" className="mt-8 inline-block rounded-full bg-card px-8 py-3.5 font-semibold text-ink transition hover:opacity-90">Create your free account</Link>
            </div>
          </div>
        </Reveal>
      </section>
      <SiteFooter />
    </main>
  );
}
