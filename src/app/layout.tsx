import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap", weight: ["400", "500"] });

const description =
  "AI engineer building local-first AI assistants: Sticky (featured on Product Hunt), Looma, LIGHT and more. B.Tech CSE (AI) at MIT Bengaluru, graduating 2027.";

export const metadata: Metadata = {
  title: "Vaibhav Raghav · AI Engineer",
  description,
  keywords: ["Vaibhav Raghav", "AI Engineer", "LLM", "Local AI", "Speech recognition", "Agents", "MIT Bengaluru"],
  authors: [{ name: "Vaibhav Raghav" }],
  openGraph: {
    title: "Vaibhav Raghav · AI Engineer",
    description,
    type: "website",
    locale: "en_US",
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#f4f1ea",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${bricolage.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen bg-paper text-ink">{children}</body>
    </html>
  );
}
