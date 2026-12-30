import Link from "next/link";

export type JobRow = { id: string; title: string; status: string; duration_seconds: number | null; created_at: string };

const LABEL: Record<string, string> = { uploaded: "Uploaded", queued: "Waiting", processing: "Transcribing", done: "Ready", failed: "Failed" };

export default function JobList({ jobs, empty }: { jobs: JobRow[]; empty: string }) {
  if (!jobs.length) return <p className="p-10 text-center text-muted">{empty}</p>;
  return (
    <ul className="divide-y divide-line">
      {jobs.map((j) => (
        <li key={j.id}>
          <Link href={`/dashboard/jobs/${j.id}`} className="flex items-center justify-between gap-4 p-4 transition hover:bg-mist">
            <div className="min-w-0">
              <p className="truncate font-medium">{j.title}</p>
              <p className="text-sm text-muted">
                {new Date(j.created_at).toLocaleDateString()}
                {j.duration_seconds ? ` · ${Math.ceil(j.duration_seconds / 60)} min` : ""}
              </p>
            </div>
            <span className={`shrink-0 rounded-full px-3 py-1 text-sm ${
              j.status === "done" ? "bg-primary-soft text-primary" : j.status === "failed" ? "bg-red-100 text-red-800" : "bg-flag-soft text-flag-text"}`}>
              {LABEL[j.status] ?? j.status}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
