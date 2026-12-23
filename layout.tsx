import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Romeotrans — transcription that shows what it isn't sure about",
  description:
    "Upload a recording and get an editable transcript with speaker labels, flagged low-confidence words, and exports.",
};

// Runs before first paint so the saved theme (or the device setting) applies with no flash.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
