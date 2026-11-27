"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  MEDITAZIONI_GIORNI,
  type MeditazioneGiorno,
} from "@/lib/meditazione-avvento";
import {
  MEDITAZIONE_PAUSE_GIORNALIERI,
  pauseCeTempo,
} from "@/lib/meditazione-audio-bus";

function isUnlocked(entry: MeditazioneGiorno, now: number) {
  const unlock = Date.parse(entry.unlockAt);
  if (Number.isNaN(unlock)) return false;
  return now >= unlock;
}

export function MeditazioniGiornaliere() {
  const [now, setNow] = useState(() => Date.now());
  const [lightbox, setLightbox] = useState<{
    images: string[];
    index: number;
  } | null>(null);
  const audioRefs = useRef<Map<string, HTMLAudioElement>>(new Map());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const pauseAll = () => {
      audioRefs.current.forEach((el) => {
        if (!el.paused) el.pause();
      });
    };
    window.addEventListener(MEDITAZIONE_PAUSE_GIORNALIERI, pauseAll);
    return () => {
      window.removeEventListener(MEDITAZIONE_PAUSE_GIORNALIERI, pauseAll);
    };
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") {
        setLightbox((cur) =>
          cur
            ? { ...cur, index: (cur.index + 1) % cur.images.length }
            : cur,
        );
      }
      if (e.key === "ArrowLeft") {
        setLightbox((cur) =>
          cur
            ? {
                ...cur,
                index: (cur.index - 1 + cur.images.length) % cur.images.length,
              }
            : cur,
        );
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [lightbox]);

  const unlocked = useMemo(
    () => MEDITAZIONI_GIORNI.filter((g) => isUnlocked(g, now)),
    [now],
  );

  const registerAudio = (key: string, el: HTMLAudioElement | null) => {
    if (el) audioRefs.current.set(key, el);
    else audioRefs.current.delete(key);
  };

  const onPartPlay = (key: string) => {
    pauseCeTempo();
    audioRefs.current.forEach((el, k) => {
      if (k !== key && !el.paused) el.pause();
    });
  };

  if (MEDITAZIONI_GIORNI.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-[var(--nav-border)] bg-[var(--paper)]/60 px-5 py-10 text-center">
        <p className="font-display text-lg text-[var(--ink)]">In arrivo</p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--ink-muted)]">
          Le meditazioni con audio e foto saranno pubblicate qui nelle date
          previste, ogni sera alle 21:00.
        </p>
      </div>
    );
  }

  if (unlocked.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-[var(--nav-border)] bg-[var(--paper)]/60 px-5 py-10 text-center">
        <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
          La prima meditazione non è ancora disponibile. Torna alle 21:00.
        </p>
      </div>
    );
  }

  const lightboxSrc = lightbox ? lightbox.images[lightbox.index] : null;

  return (
    <>
      <ul className="mt-8 space-y-10">
        {unlocked.map((g) => (
          <li key={g.id} className="border-t border-[var(--nav-border)] pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              {new Date(g.unlockAt).toLocaleDateString("it-IT", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
            <h3 className="font-display mt-2 text-xl font-semibold text-[var(--ink)] sm:text-2xl">
              {g.titolo}
            </h3>

            {g.audio.length > 0 || g.immagini.length > 0 ? (
              <div className="mt-5 flex flex-col gap-5 md:flex-row md:items-start md:gap-8">
                {g.audio.length > 0 ? (
                  <div className="min-w-0 flex-1 space-y-4 md:max-w-md">
                    {g.audio.map((part, index) => {
                      const key = `${g.id}-${index}`;
                      return (
                        <div key={key}>
                          <p className="mb-1.5 text-sm font-medium text-[var(--ink-muted)]">
                            {part.etichetta}
                          </p>
                          <audio
                            ref={(el) => registerAudio(key, el)}
                            className="w-full"
                            controls
                            preload="metadata"
                            src={part.src}
                            onPlay={() => onPartPlay(key)}
                          >
                            Il tuo browser non supporta l&apos;audio.
                          </audio>
                        </div>
                      );
                    })}
                  </div>
                ) : null}

                {g.immagini.length > 0 ? (
                  <div className="grid shrink-0 grid-cols-2 gap-2.5 md:gap-3 md:pt-1">
                    {g.immagini.map((src, index) => (
                      <button
                        key={src}
                        type="button"
                        className="group w-full max-w-[9.5rem] overflow-hidden rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:max-w-[10rem]"
                        onClick={() =>
                          setLightbox({ images: g.immagini, index })
                        }
                        aria-label={`Apri foto ${index + 1} a tutto schermo`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={src}
                          alt=""
                          className="h-auto w-full object-cover transition duration-200 group-hover:brightness-95"
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}

            {g.testo ? (
              <p className="mt-4 whitespace-pre-wrap text-[15px] leading-relaxed text-[var(--ink-muted)]">
                {g.testo}
              </p>
            ) : null}
          </li>
        ))}
      </ul>

      {lightbox && lightboxSrc ? (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Foto a tutto schermo"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="absolute right-3 top-3 z-10 rounded-full bg-white/15 px-3 py-2 text-sm font-medium text-white backdrop-blur transition hover:bg-white/25 sm:right-5 sm:top-5"
            onClick={() => setLightbox(null)}
            aria-label="Chiudi"
          >
            Chiudi
          </button>

          {lightbox.images.length > 1 ? (
            <>
              <button
                type="button"
                className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/15 px-3 py-3 text-white backdrop-blur transition hover:bg-white/25 sm:left-4"
                aria-label="Foto precedente"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((cur) =>
                    cur
                      ? {
                          ...cur,
                          index:
                            (cur.index - 1 + cur.images.length) %
                            cur.images.length,
                        }
                      : cur,
                  );
                }}
              >
                ←
              </button>
              <button
                type="button"
                className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/15 px-3 py-3 text-white backdrop-blur transition hover:bg-white/25 sm:right-4"
                aria-label="Foto successiva"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((cur) =>
                    cur
                      ? {
                          ...cur,
                          index: (cur.index + 1) % cur.images.length,
                        }
                      : cur,
                  );
                }}
              >
                →
              </button>
            </>
          ) : null}

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={lightboxSrc}
            alt=""
            className="max-h-[min(100vh-2rem,100%)] max-w-[min(100vw-1.5rem,100%)] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      ) : null}
    </>
  );
}
