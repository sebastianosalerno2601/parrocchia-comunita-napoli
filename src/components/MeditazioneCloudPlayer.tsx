"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  CANZONE_CE_TEMPO_SRC,
  CANZONE_CE_TEMPO_TESTO,
  CANZONE_CE_TEMPO_TITOLO,
} from "@/lib/meditazione-avvento";
import {
  MEDITAZIONE_PAUSE_CE_TEMPO,
  pauseGiornalieri,
} from "@/lib/meditazione-audio-bus";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function MeditazioneCloudPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrubbingRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [showLyrics, setShowLyrics] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [needsGesture, setNeedsGesture] = useState(false);
  const lyricsId = useId();

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const syncDuration = () => {
      const d = audio.duration;
      if (Number.isFinite(d) && d > 0) {
        setDuration(d);
        return;
      }
      // Alcuni MP3 espongono durata solo via seekable
      try {
        if (audio.seekable.length > 0) {
          const end = audio.seekable.end(audio.seekable.length - 1);
          if (Number.isFinite(end) && end > 0) setDuration(end);
        }
      } catch {
        /* ignore */
      }
    };

    const onTime = () => {
      if (!scrubbingRef.current) setCurrent(audio.currentTime);
    };
    const onEnded = () => setPlaying(false);
    const onPlay = () => {
      pauseGiornalieri();
      setPlaying(true);
      setNeedsGesture(false);
    };
    const onPause = () => setPlaying(false);
    const onPauseRequest = () => {
      audio.pause();
    };

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", syncDuration);
    audio.addEventListener("durationchange", syncDuration);
    audio.addEventListener("loadeddata", syncDuration);
    audio.addEventListener("canplay", syncDuration);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    window.addEventListener(MEDITAZIONE_PAUSE_CE_TEMPO, onPauseRequest);
    syncDuration();

    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", syncDuration);
      audio.removeEventListener("durationchange", syncDuration);
      audio.removeEventListener("loadeddata", syncDuration);
      audio.removeEventListener("canplay", syncDuration);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      window.removeEventListener(MEDITAZIONE_PAUSE_CE_TEMPO, onPauseRequest);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let cancelled = false;

    const tryPlay = async () => {
      try {
        await audio.play();
        if (!cancelled) setNeedsGesture(false);
      } catch {
        if (!cancelled) setNeedsGesture(true);
      }
    };

    void tryPlay();

    const unlock = () => {
      void tryPlay();
    };

    document.addEventListener("pointerdown", unlock, { once: true });
    document.addEventListener("keydown", unlock, { once: true });
    document.addEventListener("touchstart", unlock, { once: true });

    return () => {
      cancelled = true;
      document.removeEventListener("pointerdown", unlock);
      document.removeEventListener("keydown", unlock);
      document.removeEventListener("touchstart", unlock);
      audio.pause();
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
        setNeedsGesture(false);
      } catch {
        setPlaying(false);
        setNeedsGesture(true);
      }
    } else {
      audio.pause();
    }
  };

  const seekTo = (time: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const max = Number.isFinite(audio.duration) && audio.duration > 0
      ? audio.duration
      : duration;
    if (!(max > 0) || !Number.isFinite(time)) return;
    const next = Math.min(Math.max(time, 0), max);
    audio.currentTime = next;
    setCurrent(next);
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      setDuration(audio.duration);
    }
  };

  const timeFromClientX = (clientX: number) => {
    const el = trackRef.current;
    const max =
      duration > 0
        ? duration
        : Number.isFinite(audioRef.current?.duration)
          ? (audioRef.current?.duration ?? 0)
          : 0;
    if (!el || !(max > 0)) return null;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return null;
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    return ratio * max;
  };

  const onTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const time = timeFromClientX(e.clientX);
    if (time == null) return;
    e.preventDefault();
    scrubbingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    seekTo(time);
  };

  const onTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!scrubbingRef.current) return;
    const time = timeFromClientX(e.clientX);
    if (time == null) return;
    seekTo(time);
  };

  const endScrub = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!scrubbingRef.current) return;
    scrubbingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* già rilasciato */
    }
  };

  const restartFromStart = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    setCurrent(0);
    try {
      await audio.play();
      setNeedsGesture(false);
    } catch {
      setPlaying(false);
      setNeedsGesture(true);
    }
  };

  const progress = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;
  const canSeek = duration > 0;

  return (
    <div className="meditazione-cloud-float">
      <audio
        ref={audioRef}
        src={CANZONE_CE_TEMPO_SRC}
        preload="auto"
        autoPlay
        playsInline
      />

      {showLyrics ? (
        <div
          id={lyricsId}
          className="meditazione-cloud-lyrics"
          role="region"
          aria-label="Testo della canzone"
        >
          <div className="flex items-center justify-between gap-3 border-b border-[var(--nav-border)] pb-3">
            <p className="font-display text-sm font-semibold text-[var(--ink)]">
              Testo — {CANZONE_CE_TEMPO_TITOLO}
            </p>
            <button
              type="button"
              className="text-xs font-medium text-[var(--accent)] underline-offset-2 hover:underline"
              onClick={() => setShowLyrics(false)}
            >
              Chiudi
            </button>
          </div>
          <pre className="mt-3 max-h-[min(42vh,22rem)] overflow-y-auto whitespace-pre-wrap font-sans text-[13px] leading-relaxed text-[var(--ink-muted)] sm:text-sm">
            {CANZONE_CE_TEMPO_TESTO}
          </pre>
        </div>
      ) : null}

      <div
        className="meditazione-cloud"
        role="region"
        aria-label="Lettore canzone C'è Tempo"
      >
        <div className="meditazione-cloud__puff meditazione-cloud__puff--a" aria-hidden />
        <div className="meditazione-cloud__puff meditazione-cloud__puff--b" aria-hidden />
        <div className="meditazione-cloud__puff meditazione-cloud__puff--c" aria-hidden />

        <div className="relative z-10 flex items-center gap-3 px-4 py-3.5 sm:gap-3.5 sm:px-5 sm:py-4">
          <button
            type="button"
            onClick={togglePlay}
            className="meditazione-cloud__play shrink-0"
            aria-label={playing ? "Ferma la canzone" : "Avvia la canzone"}
          >
            {playing ? <StopIcon /> : <PlayIcon />}
          </button>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
                  Canzone dell&apos;attesa
                </p>
                <p className="font-display truncate text-base font-semibold text-[var(--ink)] sm:text-lg">
                  {CANZONE_CE_TEMPO_TITOLO}
                </p>
              </div>
              <button
                type="button"
                onClick={restartFromStart}
                className="meditazione-cloud__restart shrink-0"
                aria-label="Riparti da capo"
                title="Riparti da capo"
              >
                <RestartIcon />
              </button>
            </div>

            <div className="mt-2 flex items-center gap-2 text-[10px] tabular-nums text-[var(--ink-muted)] sm:text-xs">
              <span className="w-8 shrink-0 text-right">{formatTime(current)}</span>
              <div
                ref={trackRef}
                className={`meditazione-cloud__track ${canSeek ? "" : "is-disabled"}`}
                role="slider"
                tabIndex={canSeek ? 0 : -1}
                aria-label="Posizione nel brano"
                aria-valuemin={0}
                aria-valuemax={Math.round(duration) || 0}
                aria-valuenow={Math.round(current)}
                aria-valuetext={formatTime(current)}
                aria-disabled={!canSeek}
                onPointerDown={onTrackPointerDown}
                onPointerMove={onTrackPointerMove}
                onPointerUp={endScrub}
                onPointerCancel={endScrub}
                onKeyDown={(e) => {
                  if (!canSeek) return;
                  const step = e.shiftKey ? 10 : 5;
                  if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                    e.preventDefault();
                    seekTo(current + step);
                  } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                    e.preventDefault();
                    seekTo(current - step);
                  } else if (e.key === "Home") {
                    e.preventDefault();
                    seekTo(0);
                  } else if (e.key === "End") {
                    e.preventDefault();
                    seekTo(duration);
                  }
                }}
              >
                <span className="meditazione-cloud__track-fill" style={{ width: `${progress}%` }} />
                <span
                  className="meditazione-cloud__track-thumb"
                  style={{ left: `${progress}%` }}
                />
              </div>
              <span className="w-8 shrink-0">{formatTime(duration)}</span>
            </div>

            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
              <button
                type="button"
                className="font-display text-xs font-medium text-[var(--accent)] underline-offset-2 transition hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                aria-expanded={showLyrics}
                aria-controls={lyricsId}
                onClick={() => setShowLyrics((v) => !v)}
              >
                {showLyrics ? "Nascondi testo" : "Mostra testo"}
              </button>
              {needsGesture && !playing ? (
                <span className="text-[10px] text-[var(--ink-muted)] sm:text-xs">
                  Tocca play per avviare
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 translate-x-0.5" fill="currentColor" aria-hidden>
      <path d="M8 5.5v13l11-6.5-11-6.5z" />
    </svg>
  );
}

function StopIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <rect x="6.5" y="6.5" width="11" height="11" rx="1.5" />
    </svg>
  );
}

function RestartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3.5 12a8.5 8.5 0 1 0 2.2-5.7" />
      <path d="M3.5 4.5v4.2H7.7" />
    </svg>
  );
}
