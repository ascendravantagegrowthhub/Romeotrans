"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Re-fetches server data every few seconds while a job is still running.
export default function AutoRefresh({ active }: { active: boolean }) {
  const router = useRouter();
  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => router.refresh(), 4000);
    return () => clearInterval(t);
  }, [active, router]);
  return null;
}
