import Link from "next/link";
import Reveal from "@/components/Reveal";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageHero from "@/components/PageHero";

// Edit these when your prices are decided. Leave blank to show "Announced at launch".
const TIERS = [
  { name: "Free", price: "30 minutes", note: "on us, no card needed", live: true, cta: "Start free", href: "/login?mode=signup",
    points: ["Speaker labels and timestamps", "Doubtful words highlighted", "Word, PDF, text and subtitle downloads"] },
  { name: "Pay as you go", price: "", note: "minute packs in naira or dollars", live: false, cta: "Get 30 free minutes", href: "/login?mode=signup", featured: true,
    points: ["Buy minutes when you need them", "Pay with card or bank transfer", "Minutes never expire"] },
  { name: "Human reviewed", price: "", note: "AI plus a careful human reader", live: false, cta: "Start free", href: "/login?mode=signup",
    points: ["For legal, medical and media work", "Best for Yoruba, Igbo, Hausa and Pidgin", "Delivered with a quality check"] },
];

const FAQ: [string, string][] = [
  ["How do minutes work?", "Each transcription uses minutes equal to the length of your recording. New accounts start with 30 free minutes."],
  ["What files can I upload?", "Audio and video such as MP3, WAV, M4A and MP4, up to 50 MB per file for now."],
  ["Which languages are available?", "English in all accents, French, Spanish, Portuguese and German today. Yoruba, Igbo, Hausa and Pidgin are coming."],
  ["How do I know where it made mistakes?", "Words the system is unsure about are highlighted in your transcript, so you can check those first."],
];

export default function Pricing() {
  return (
    <main className="bg-mist text-ink">
      <SiteHeader />
      <PageHero eyebrow="Pricing" title={<>Start free. <span className="text-primary">Pay only for what you transcribe.</span></>}>
        Simple minute-based pricing for Nigerian and international customers.
      </PageHero>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {TIERS.map((t, i) => (
            <Reveal key={t.name} delay={i * 110}>
              <div className={`flex h-full flex-col rounded-2xl border p-8 card3d ${t.featured ? "border-primary bg-card shadow-xl shadow-primary/15" : "border-line bg-card"}`}>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">{t.name}</h2>
                  {t.featured && <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">Popular</span>}
                </div>
                <p className="mt-5 font-display text-4xl font-bold">{t.price || "Announced at launch"}</p>
                <p className="mt-1 text-sm text-muted">{t.note}</p>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {t.points.map((p) => (<li key={p} className="flex gap-2"><span className="text-primary">✓</span>{p}</li>))}
                </ul>
                <Link href={t.href} className={`mt-8 rounded-full px-6 py-3 text-center font-semibold transition ${t.featured ? "bg-primary text-onprimary hover:bg-primary-hover" : "border border-line hover:border-primary"}`}>{t.cta}</Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-card">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <Reveal><h2 className="font-display text-3xl font-bold md:text-4xl">Questions</h2></Reveal>
          <div className="mt-8 divide-y divide-line rounded-2xl border border-line bg-mist">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">{q}<span className="text-primary transition group-open:rotate-45">+</span></summary>
                <p className="mt-3 text-muted">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
