import { createClient } from "@/lib/supabase/server";
import ThemeToggle from "@/components/ThemeToggle";

export default async function Settings() {
  const supabase = await createClient();
  const { data: profile } = await supabase.from("profiles").select("email, credit_seconds, created_at").single();

  const rows: [string, React.ReactNode][] = [
    ["Email", profile?.email ?? "—"],
    ["Plan", "Free"],
    ["Minutes left", Math.floor((profile?.credit_seconds ?? 0) / 60)],
    ["Appearance", <ThemeToggle key="t" />],
  ];

  return (
    <main className="mx-auto max-w-2xl px-6 py-8">
      <h1 className="font-display text-3xl font-bold">Settings</h1>
      <dl className="mt-6 divide-y divide-line rounded-2xl border border-line bg-card">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-4 p-5">
            <dt className="text-muted">{k}</dt>
            <dd className="font-medium">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 rounded-xl border border-line bg-card p-5 text-sm text-muted">
        Billing and a delete-my-data option are coming soon.
      </p>
    </main>
  );
}
