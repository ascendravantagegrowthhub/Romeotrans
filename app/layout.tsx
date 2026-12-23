import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Romeotrans — transcription that shows what it isn't sure about",
  description:
    "Upload a recording and get an editable transcript with speaker labels, flagged low-confidence words, and exports.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
