import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 text-sm md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-bold">Romeo<span className="text-primary">trans</span></p>
          <p className="mt-2 max-w-xs text-muted">Transcripts you can trust, in the accents you actually hear.</p>
        </div>
        <div className="space-y-2">
          <p className="font-semibold">Product</p>
          <Link href="/languages" className="block text-muted hover:text-ink">Languages</Link>
          <Link href="/pricing" className="block text-muted hover:text-ink">Pricing</Link>
          <Link href="/login" className="block text-muted hover:text-ink">Log in</Link>
        </div>
        <div className="space-y-2">
          <p className="font-semibold">Start</p>
          <Link href="/login?mode=signup" className="block text-muted hover:text-ink">Get 30 free minutes</Link>
        </div>
      </div>
      <p className="border-t border-line px-6 py-5 text-center text-xs text-muted">© {new Date().getFullYear()} Romeotrans</p>
    </footer>
  );
}
