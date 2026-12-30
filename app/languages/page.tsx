import Link from "next/link";
import Reveal from "@/components/Reveal";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageHero from "@/components/PageHero";

const LIVE = ["English (all accents)", "French", "Spanish", "Portuguese", "German"];
const SOON: [string, string][] = [
  ["Yoruba", "Tone marks and dotted letters carried through to your exports."],
  ["Igbo", "Built to keep dotted vowels and tone marks intact."],
  ["Hausa", "Spoken across Nigeria and the wider region."],
  ["Nigerian Pidgin", "Including speech that switches between Pidgin and English."],
];
const STEPS: [string, string][] = [
  ["A specialist engine", "Each language gets the speech engine that performs best on real Nigerian recordings, chosen by testing, not guessing."],
  ["Your own vocabulary", "Names, places and jargon you add are listened for first."],
  ["Doubt shown, not hidden", "Words the system is unsure about are highlighted, so you only review what matters."],
  ["Humans where machines struggle", "An optional human review step for the languages where AI still needs a careful reader."],
];

export default function Languages() {
  return (
    <main className="bg-mist text-ink">
      <SiteHeader />
      <PageHero eyebrow="Languages" title={<>Built for the way <span className="text-primary">Nigeria speaks.</span></>}>
        English in every accent today, and Yoruba, Igbo, Hausa and Pidgin on the way.
      </PageHero>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <Reveal><h2 className="font-display text-3xl font-bold md:text-4xl">Available now</h2></Reveal>
        <div className="mt-8 flex flex-wrap gap-3">
          {LIVE.map((l, i) => (
            <Reveal key={l} delay={i * 70}>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 font-medium">
                <span className="h-2 w-2 rounded-full bg-primary" /> {l}
              </span>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20"><h2 className="font-display text-3xl font-bold md:text-4xl">Coming next</h2></Reveal>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {SOON.map(([name, note], i) => (
            <Reveal key={name} delay={i * 100}>
              <div className="h-full rounded-2xl border border-line bg-card p-7 card3d hover:border-primary">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-bold">{name}</h3>
                  <span className="rounded-full bg-flag-soft px-3 py-1 text-xs font-semibold text-flag-text">Coming soon</span>
                </div>
                <p className="mt-3 text-muted">{note}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-6">
          <p className="rounded-xl border border-line bg-card p-5 text-sm text-muted">
            Machines are still less accurate on Igbo and Yoruba than on English, so expect to review more of these transcripts.
            We would rather say that plainly than overpromise.
          </p>
        </Reveal>
      </section>

      <section className="border-t border-line bg-card">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal><h2 className="font-display text-3xl font-bold md:text-4xl">How we will make them accurate</h2></Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {STEPS.map(([t, d], i) => (
              <Reveal key={t} delay={i * 90}>
                <div className="flex h-full gap-5 rounded-2xl border border-line bg-mist p-6">
                  <span className="font-display text-4xl text-primary">0{i + 1}</span>
                  <div><h3 className="text-lg font-semibold">{t}</h3><p className="mt-1 text-muted">{d}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <Reveal>
          <div className="rounded-3xl bg-primary p-10 text-center text-onprimary md:p-14">
            <h2 className="font-display text-3xl font-bold md:text-4xl">Be first when your language goes live.</h2>
            <Link href="/login?mode=signup" className="mt-7 inline-block rounded-full bg-card px-8 py-3.5 font-semibold text-ink transition hover:opacity-90">Create a free account</Link>
          </div>
        </Reveal>
      </section>
      <SiteFooter />
    </main>
  );
}
