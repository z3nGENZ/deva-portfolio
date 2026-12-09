import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/navigation/Nav";
import Footer from "@/components/footer/Footer";
import Cursor from "@/components/cursor/Cursor";
import Loader from "@/components/transitions/Loader";
import SmoothScroll from "@/components/transitions/SmoothScroll";
import ScrollReveal from "@/components/transitions/ScrollReveal";

const space = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://z3ngenz.github.io"),
  title: {
    default: "DEVA — Creative Developer & Systems Engineer",
    template: "%s — DEVA",
  },
  description:
    "DEVA is an independent creative developer and systems engineer building beyond the interface: Linux engineering, Android systems, cybersecurity research, AI agents and interactive web experiences.",
  keywords: [
    "creative developer",
    "systems engineer",
    "Linux",
    "Android systems",
    "cybersecurity research",
    "AI agents",
    "interactive portfolio",
    "WebGL",
  ],
  authors: [{ name: "DEVA" }],
  openGraph: {
    type: "website",
    title: "DEVA — Building Beyond the Interface",
    description:
      "Linux engineering, Android systems, cybersecurity research, AI agents and interactive web development.",
    siteName: "DEVA",
  },
  twitter: {
    card: "summary_large_image",
    title: "DEVA — Building Beyond the Interface",
    description:
      "Independent creative developer & systems engineer. Linux · Android · Security · AI · Interactive web.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${space.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="grain">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-bone focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-void"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Cursor />
        <Loader />
        <Nav />
        <ScrollReveal />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
