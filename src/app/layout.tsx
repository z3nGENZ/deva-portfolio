import type { Metadata } from "next";
import { Archivo } from "next/font/google";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
import "./globals.css";
import Chrome from "@/components/navigation/Chrome";
import Footer from "@/components/footer/Footer";
import Cursor from "@/components/cursor/Cursor";
import SmoothScroll from "@/components/transitions/SmoothScroll";
import ScrollReveal from "@/components/transitions/ScrollReveal";


export const metadata: Metadata = {
  metadataBase: new URL("https://z3ngenz.github.io"),
  title: {
    default: "DEVA | Creative Developer and Systems Engineer",
    template: "%s | DEVA",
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
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icons/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    title: "DEVA | Building Beyond the Interface",
    description:
      "Linux engineering, Android systems, cybersecurity research, AI agents and interactive web development.",
    siteName: "DEVA",
  },
  twitter: {
    card: "summary_large_image",
    title: "DEVA | Building Beyond the Interface",
    description:
      "Independent creative developer & systems engineer. Linux, Android, security, AI and the interactive web.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable}>
      <head>
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self' https://api.github.com https://github-contributions-api.jogruber.de; object-src 'none'; base-uri 'self'; form-action 'self' mailto:"
        />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
      </head>
      <body className="grain">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-bone focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-void"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Cursor />
        <Chrome />
        <ScrollReveal />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
