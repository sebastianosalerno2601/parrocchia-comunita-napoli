"use client";

import { LetterFlipBook } from "@/components/LetterFlipBook";

const PAGES = [
  {
    src: "/lettera-natale/Foglio2.png",
    alt: "Lettera di Natale 2026 — messaggio del parroco",
  },
  {
    src: "/lettera-natale/Foglio3.png",
    alt: "Lettera di Natale 2026 — continuazione",
  },
  {
    src: "/lettera-natale/Foglio4.png",
    alt: "Lettera di Natale 2026 — auguri e firme",
  },
  {
    src: "/lettera-natale/Foglio1.png",
    alt: "Lettera di Natale 2026 — calendario celebrazioni",
  },
] as const;

/** Pannelli verticali del volantino (~926×1311). */
const PAGE_WIDTH = 460;
const PAGE_HEIGHT = 651;

export function LetteraNataleFlipBook() {
  return (
    <LetterFlipBook
      sectionId="lettera-natale"
      eyebrow="Comunità parrocchiale"
      title="Lettera in preparazione del Natale"
      subtitle="Una nascita per l’insieme: il messaggio di Don Alessandro e il calendario delle celebrazioni."
      pages={PAGES}
      pageWidth={PAGE_WIDTH}
      pageHeight={PAGE_HEIGHT}
      minWidth={280}
      maxWidth={540}
      minHeight={420}
      maxHeight={780}
      downloadHref="/lettera-natale/Lettera_Natale_2026.pdf"
      downloadLabel="Scarica la lettera di Natale"
      secondaryLink={{
        href: "/lettera-pastorale",
        label: "Lettera pastorale 2026/27",
      }}
    />
  );
}
