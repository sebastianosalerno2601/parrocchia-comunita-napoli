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
  const audioRefs = useRef<Map<string, HTMLAudioElement>>(new Map());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 60_000);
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

  const unlocked = useMemo(
    () => MEDITAZIONI_GIORNI.filter((g) => isUnlocked(g, now)),
    [now],
  );

  const registerAudio = (id: string, el: HTMLAudioElement | null) => {
    if (el) audioRefs.current.set(id, el);
    else audioRefs.current.delete(id);
  };

  const onGiornoPlay = (id: string) => {
    pauseCeTempo();
    audioRefs.current.forEach((el, key) => {
      if (key !== id && !el.paused) el.pause();
    });
  };

  if (MEDITAZIONI_GIORNI.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-[var(--nav-border)] bg-[var(--paper)]/60 px-5 py-10 text-center">
        <p className="font-display text-lg text-[var(--ink)]">
          In arrivo
        </p>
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

  return (
    <ul className="mt-8 space-y-10">
      {unlocked.map((g) => (
        <li key={g.id} className="border-t border-[var(--nav-border)] pt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            {new Date(g.unlockAt).toLocaleDateString("it-IT", {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </p>
          <h3 className="font-display mt-2 text-xl font-semibold text-[var(--ink)] sm:text-2xl">
            {g.titolo}
          </h3>
          {g.audioSrc ? (
            <audio
              ref={(el) => registerAudio(g.id, el)}
              className="mt-4 w-full max-w-md"
              controls
              preload="metadata"
              src={g.audioSrc}
              onPlay={() => onGiornoPlay(g.id)}
            >
              Il tuo browser non supporta l&apos;audio.
            </audio>
          ) : null}
          {g.immagini.length > 0 ? (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {g.immagini.map((src) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={src}
                  src={src}
                  alt=""
                  className="h-auto w-full rounded-xl object-cover"
                  loading="lazy"
                />
              ))}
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
  );
}
