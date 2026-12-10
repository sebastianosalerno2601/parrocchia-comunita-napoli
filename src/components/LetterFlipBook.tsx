"use client";

import Image from "next/image";
import Link from "next/link";
import HTMLFlipBook from "react-pageflip";
import { forwardRef, useId, useRef, useState } from "react";

export type LetterFlipPage = {
  src: string;
  alt: string;
};

export type LetterFlipBookProps = {
  sectionId: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  pages: readonly LetterFlipPage[];
  /** Larghezza pagina (proporzione del volantino). */
  pageWidth: number;
  /** Altezza pagina (proporzione del volantino). */
  pageHeight: number;
  minWidth?: number;
  maxWidth?: number;
  minHeight?: number;
  maxHeight?: number;
  /** Link secondario opzionale sotto il volantino. */
  secondaryLink?: { href: string; label: string };
  downloadHref?: string;
  downloadLabel?: string;
};

type FlipBookApi = {
  flipNext: (corner?: "top" | "bottom") => void;
  flipPrev: (corner?: "top" | "bottom") => void;
  flip: (page: number, corner?: "top" | "bottom") => void;
};

type FlipBookHandle = {
  pageFlip: () => FlipBookApi;
};

const LetterPage = forwardRef<
  HTMLDivElement,
  LetterFlipPage & { priority?: boolean }
>(function LetterPage({ src, alt, priority }, ref) {
  return (
    <article ref={ref} className="letter-flipbook-page">
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={1700}
        sizes="(max-width: 640px) calc(100vw - 2rem), 70vw"
        className="h-full w-full object-contain bg-white"
        priority={priority}
      />
    </article>
  );
});

export function LetterFlipBook({
  sectionId,
  eyebrow,
  title,
  subtitle,
  pages,
  pageWidth,
  pageHeight,
  minWidth = 270,
  maxWidth = 720,
  minHeight = 220,
  maxHeight = 713,
  secondaryLink,
  downloadHref,
  downloadLabel = "Scarica il PDF",
}: LetterFlipBookProps) {
  const titleId = useId();
  const bookRef = useRef<FlipBookHandle | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [orientation, setOrientation] = useState<"portrait" | "landscape">(
    "portrait",
  );

  const pageCount = pages.length;
  const visiblePageEnd =
    orientation === "landscape"
      ? Math.min(currentPage + 2, pageCount)
      : currentPage + 1;
  const canGoPrevious = currentPage > 0;
  const canGoNext =
    currentPage < pageCount - (orientation === "landscape" ? 2 : 1);

  const flipTo = (page: number) => {
    if (page === currentPage) return;
    bookRef.current?.pageFlip().flip(page, "top");
  };

  return (
    <section
      id={sectionId}
      className="relative scroll-mt-[calc(5rem+env(safe-area-inset-top,0px))] overflow-hidden border-y border-(--nav-border) bg-(--paper-deep)/45 px-4 py-14 sm:scroll-mt-6 sm:py-18"
      aria-labelledby={titleId}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70 [background:radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.92),transparent_58%),radial-gradient(ellipse_at_50%_100%,rgba(139,105,20,0.11),transparent_68%)]"
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-(--accent)">
            {eyebrow}
          </p>
          <h2
            id={titleId}
            className="font-display mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl leading-relaxed text-(--ink-muted)">
            {subtitle}
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-6xl sm:mt-10">
          <div className="letter-flipbook-stage">
            <HTMLFlipBook
              ref={bookRef}
              startPage={0}
              width={pageWidth}
              height={pageHeight}
              size="stretch"
              minWidth={minWidth}
              maxWidth={maxWidth}
              minHeight={minHeight}
              maxHeight={maxHeight}
              drawShadow
              flippingTime={900}
              usePortrait
              startZIndex={0}
              autoSize
              maxShadowOpacity={0.52}
              showCover={false}
              mobileScrollSupport
              clickEventForward
              useMouseEvents
              swipeDistance={30}
              showPageCorners
              disableFlipByClick={false}
              className="letter-flipbook"
              style={{}}
              onFlip={(event: { data: number }) => setCurrentPage(event.data)}
              onChangeOrientation={(event: {
                data: "portrait" | "landscape";
              }) => setOrientation(event.data)}
            >
              {pages.map((page, index) => (
                <LetterPage
                  key={page.src}
                  {...page}
                  priority={index === 0}
                />
              ))}
            </HTMLFlipBook>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            <button
              type="button"
              onClick={() => bookRef.current?.pageFlip().flipPrev("top")}
              className="letter-carousel-mobile-arrow"
              aria-label="Pagina precedente"
              disabled={!canGoPrevious}
            >
              <ArrowLeft />
            </button>

            <p
              className="min-w-28 text-center text-xs font-semibold uppercase tracking-[0.18em] text-(--ink-muted)"
              aria-live="polite"
            >
              {orientation === "landscape" && pageCount > 1
                ? `Pagine ${currentPage + 1}–${visiblePageEnd} di ${pageCount}`
                : `Pagina ${currentPage + 1} di ${pageCount}`}
            </p>

            <button
              type="button"
              onClick={() => bookRef.current?.pageFlip().flipNext("top")}
              className="letter-carousel-mobile-arrow"
              aria-label="Pagina successiva"
              disabled={!canGoNext}
            >
              <ArrowRight />
            </button>
          </div>

          {pageCount > 1 ? (
            <div
              className="mt-5 flex items-center justify-center gap-2 sm:hidden"
              role="tablist"
              aria-label={`Pagine di ${title}`}
            >
              {pages.map((page, index) => (
                <button
                  key={page.src}
                  type="button"
                  role="tab"
                  aria-selected={index === currentPage}
                  aria-label={`Vai a pagina ${index + 1}`}
                  onClick={() => flipTo(index)}
                  className={[
                    "flex h-9 min-w-9 items-center justify-center rounded-full border text-xs font-semibold transition duration-300",
                    index === currentPage
                      ? "border-(--accent) bg-(--accent) px-3 text-background shadow-sm"
                      : "border-(--nav-border) bg-white/70 text-(--ink-muted) hover:border-(--accent) hover:text-(--accent)",
                  ].join(" ")}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          ) : null}

          <p className="mt-3 text-center text-xs text-(--ink-muted)">
            Trascina un angolo o scorri lateralmente per sfogliare la lettera.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {downloadHref ? (
              <a
                href={downloadHref}
                download
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-(--accent) bg-(--paper)/90 px-5 py-2.5 text-sm font-semibold text-(--accent) shadow-sm transition hover:bg-(--accent) hover:text-background"
              >
                {downloadLabel}
              </a>
            ) : null}
            {secondaryLink ? (
              <Link
                href={secondaryLink.href}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-(--nav-border) bg-white/80 px-5 py-2.5 text-sm font-semibold text-foreground transition hover:border-(--accent) hover:text-(--accent)"
              >
                {secondaryLink.label}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowLeft() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="h-5 w-5 fill-none stroke-current stroke-2"
    >
      <path d="m14.5 5-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="h-5 w-5 fill-none stroke-current stroke-2"
    >
      <path d="m9.5 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
