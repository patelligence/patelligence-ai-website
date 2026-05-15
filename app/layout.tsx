import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Chatbot } from "@/components/chatbot";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://patelligence.ai";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Patelligence AI — Practical AI automation for SMBs",
    template: "%s · Patelligence AI",
  },
  description:
    "Patelligence AI helps small and medium-sized businesses reduce admin work, respond faster to customers, automate intake, and streamline daily operations with practical AI workflows.",
  keywords: [
    "AI automation",
    "small business automation",
    "AI workflow",
    "AI chatbot",
    "missed call text back",
    "lead follow-up",
    "AI for SMB",
  ],
  authors: [{ name: "Patelligence AI" }],
  openGraph: {
    type: "website",
    title: "Patelligence AI — Practical AI automation for SMBs",
    description:
      "Reduce admin work, respond faster to customers, and streamline daily operations with practical AI workflows built for small and medium-sized businesses.",
    url: siteUrl,
    siteName: "Patelligence AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "Patelligence AI",
    description:
      "Practical AI workflow systems for small and medium-sized businesses.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} dark`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <Chatbot />
      </body>
    </html>
  );
}
