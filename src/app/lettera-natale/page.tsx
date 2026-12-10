import type { Metadata } from "next";
import Link from "next/link";
import { LetteraNataleFlipBook } from "@/components/LetteraNataleFlipBook";

export const metadata: Metadata = {
  title: "Lettera di Natale 2026",
  description:
    "Lettera di Natale 2026 della comunità parrocchiale: messaggio di Don Alessandro e calendario delle celebrazioni.",
  alternates: {
    canonical: "/lettera-natale",
  },
};

export default function LetteraNatalePage() {
  return (
    <main className="flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-6xl px-4 pt-8 sm:pt-10">
        <Link
          href="/"
          className="inline-flex text-sm font-medium text-(--accent) underline-offset-4 transition hover:underline"
        >
          ← Torna alla home
        </Link>
      </div>
      <LetteraNataleFlipBook />
    </main>
  );
}
