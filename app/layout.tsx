import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Prompt per Analisi di Mercato Completa",
  description:
    "Un prompt strutturato e dettagliato per guidare un'intelligenza artificiale nell'analisi completa di un mercato, dai segmenti target ai competitor e alle strategie di crescita.",
  keywords: [
    "analisi di mercato",
    "prompt",
    "ricerca di mercato",
    "strategia",
    "business intelligence"
  ],
  metadataBase: new URL("https://agentic-08dcab94.vercel.app"),
  openGraph: {
    title: "Prompt per Analisi di Mercato Completa",
    description:
      "Struttura dettagliata per richiedere a un'AI una ricerca di mercato approfondita e azionabile.",
    url: "https://agentic-08dcab94.vercel.app",
    siteName: "Market Prompt Studio",
    locale: "it_IT",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Prompt per Analisi di Mercato Completa",
    description:
      "Struttura dettagliata per richiedere a un'AI una ricerca di mercato approfondita e azionabile."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="it" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
