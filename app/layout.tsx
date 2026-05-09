import type { Metadata } from "next";
import { Syne, Outfit, Space_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({ subsets: ["latin"], variable: "--font-display" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-body" });
const spaceMono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Chest Clinic Tiruchirappalli | Pulmonologist & Respiratory Specialist",
  description: "Expert pulmonology care in Trichy. Asthma, TB, COPD, sleep apnea & respiratory infection treatment. 4.0★ · 143 Google Reviews · Evening hours. Call +91 94874 75402.",
  keywords: [
    "chest clinic trichy", "pulmonologist tiruchirappalli",
    "asthma doctor trichy", "TB treatment trichy",
    "chest specialist annamalai nagar", "COPD treatment trichy",
    "respiratory doctor tiruchirappalli"
  ],
  openGraph: {
    title: "Chest Clinic Tiruchirappalli",
    description: "Every Breath Matters. Pulmonology & respiratory care by an expert.",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${outfit.variable} ${spaceMono.variable}`}>
      <body className="antialiased font-sans bg-bg text-text-white">
        {children}
      </body>
    </html>
  );
}
