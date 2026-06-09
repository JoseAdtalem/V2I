import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Walden University Companion POCs",
  description:
    "Two UX explorations of an AI-powered virtual companion for Walden University prospective students: a voice-first orb and an expressive avatar.",
};

export const viewport = {
  themeColor: "#00657c",
  width: "device-width" as const,
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className="font-sans antialiased"
        style={{
          backgroundColor: "#041a21",
          color: "#e5e7eb",
          fontFamily:
            "Gill Sans, 'Gill Sans MT', 'Gill Sans', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}
