import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NoShow Guard — Predict & Prevent Patient No-Shows",
  description: "ML-powered no-show prediction and automated SMS reminders for medical practices, dental offices, and therapy clinics."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="64634a79-63b0-4b0a-9b0f-db80d4d1675a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
