import Styles3D from "@/components/Styles3D";

export default function PageHero({ eyebrow, title, children }: { eyebrow: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line" style={{ perspective: "900px" }}>
      <Styles3D />
      <div className="anim-float absolute -left-24 top-0 h-80 w-80 rounded-full bg-primary/20 blur-3xl" aria-hidden />
      <div className="anim-float absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" style={{ animationDelay: "-3s" }} aria-hidden />
      <div className="ring3d left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2" aria-hidden />
      <div className="ring3d left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 opacity-50" style={{ animationDuration: "26s" }} aria-hidden />
      <div className="relative mx-auto max-w-4xl px-6 py-20 text-center md:py-28">
        <p className="mx-auto mb-5 inline-block rounded-full border border-line bg-card px-4 py-1.5 text-sm text-muted">{eyebrow}</p>
        <h1 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl" style={{ animation: "rise .7s both" }}>{title}</h1>
        {children && <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted" style={{ animation: "rise .7s .15s both" }}>{children}</p>}
      </div>
    </section>
  );
}
