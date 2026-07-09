import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import GlowBackground from "@/components/GlowBackground";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Parallel Universe AI | Scenario Simulation Engine",
  description: "Explore realistic hypothetical futures and alternate timelines based on your decisions. Actively simulated by multiple AI experts.",
  icons: {
    icon: "/favicon.ico",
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
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#030008] text-gray-200">
        <GlowBackground />
        <NavBar />
        <main className="flex-grow pt-16 flex flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
