import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to DEVA. Project ideas, questions about the work, or just Linux and Android talk. Email is fastest, and every message is read by a human.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
