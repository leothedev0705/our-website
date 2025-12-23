import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CursorFollower from "@/components/CursorFollower";
import AIChatbot from "@/components/AIChatbot";
import WavyDivider from "@/components/WavyDivider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ignis Primus | AI-Applied Intelligence Organization",
  description: "An AI-Applied Intelligence organization building solutions on ecosystems across finance, healthcare, and education.",
  icons: {
    icon: "/images/sections/ignis Logo.png",
    apple: "/images/sections/ignis Logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <CursorFollower />
        <Header />
        <main>{children}</main>
        <WavyDivider />
        <Footer />
        <AIChatbot />
      </body>
    </html>
  );
}

