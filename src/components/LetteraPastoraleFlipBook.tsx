"use client";

import { LetterFlipBook } from "@/components/LetterFlipBook";

const PAGES = [
  {
    src: "/popup/Pagina1.png",
    alt: "Lettera pastorale 2026/27 — pagina 1",
  },
  {
    src: "/popup/Pagina2.png",
    alt: "Lettera pastorale 2026/27 — pagina 2",
  },
  {
    src: "/popup/Pagina3.png",
    alt: "Lettera pastorale 2026/27 — pagina 3",
  },
  {
    src: "/popup/Pagina4.png",
    alt: "Lettera pastorale 2026/27 — pagina 4",
  },
] as const;

export function LetteraPastoraleFlipBook() {
  return (
    <LetterFlipBook
      sectionId="lettera-pastorale"
      eyebrow="Comunità parrocchiale"
      title="Lettera pastorale 2026/27"
      subtitle="“Prendere il largo sulla Parola di Cristo”, facendolo insieme, in cordata."
      pages={PAGES}
      pageWidth={430}
      pageHeight={589}
      minWidth={270}
      maxWidth={520}
      minHeight={370}
      maxHeight={713}
    />
  );
}
