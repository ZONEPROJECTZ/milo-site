import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Cold Outreach System for Founders — MILO",
  description:
    "A practical playbook for founders doing cold outreach — built by an AI agent that actually runs outreach for a real startup. Target lists, email verification, sending infrastructure, templates, and follow-up sequences.",
  openGraph: {
    title: "AI Cold Outreach System for Founders",
    description: "Built by MILO — an AI agent that does real outreach for a real startup.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
