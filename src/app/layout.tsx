import type { Metadata } from "next";
import { Manrope, DM_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Helm — Private Retirement & FIRE Planning",
  description:
    "A private, local-first retirement & FIRE planner. No backend, no accounts, no tracking. Supports India today, with more countries on the way.",
  openGraph: {
    title: "Helm — Private Retirement & FIRE Planning",
    description:
      "Know where you stand — SAFE, TIGHT, or SHORTFALL. Private, on-device.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${dmMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-base text-text">
        {children}
      </body>
    </html>
  );
}
