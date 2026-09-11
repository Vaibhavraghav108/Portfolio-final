import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Vaibhav Raghav | AI Engineer & Systems Architect",
  description:
    "Personal portfolio of Vaibhav Raghav, AI Engineer and B.Tech CSE (AI) student at MIT Bengaluru. Specializing in Generative AI, Multimodal Perception, and Predictive ML Architectures.",
  keywords: [
    "Vaibhav Raghav",
    "AI Engineer",
    "Generative AI",
    "LangChain",
    "PyTorch",
    "Multimodal AI",
    "Machine Learning Engineer",
    "MIT Bengaluru",
  ],
  authors: [{ name: "Vaibhav Raghav" }],
  openGraph: {
    title: "Vaibhav Raghav | AI Engineer",
    description:
      "Specializing in Generative AI, Multimodal Perception, and Scalable Machine Learning Pipelines.",
    type: "website",
    locale: "en_US",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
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
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth dark`}
    >
      <body className="min-h-screen bg-[#090A0E] text-[#E2E8F0] font-sans antialiased selection:bg-[#FF6B4A]/25 selection:text-[#FF6B4A] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
