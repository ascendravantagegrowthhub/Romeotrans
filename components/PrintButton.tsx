"use client";

export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="rounded-full px-5 py-2 text-sm font-semibold"
      style={{ background: "#2563EB", color: "#fff" }}
    >
      Save as PDF
    </button>
  );
}
