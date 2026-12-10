import type { Metadata } from "next";
import Link from "next/link";
import { LetteraPastoraleFlipBook } from "@/components/LetteraPastoraleFlipBook";

export const metadata: Metadata = {
  title: "Lettera pastorale 2026/27",
  description:
    "Lettera pastorale 2026/27 della comunità parrocchiale: prendere il largo sulla Parola di Cristo, insieme, in cordata.",
  alternates: {
    canonical: "/lettera-pastorale",
  },
};

export default function LetteraPastoralePage() {
  return (
    <main className="flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-6xl px-4 pt-8 sm:pt-10">
        <Link
          href="/lettera-natale"
          className="inline-flex text-sm font-medium text-(--accent) underline-offset-4 transition hover:underline"
        >
          ← Torna alla lettera di Natale
        </Link>
      </div>
      <LetteraPastoraleFlipBook />
    </main>
  );
}
