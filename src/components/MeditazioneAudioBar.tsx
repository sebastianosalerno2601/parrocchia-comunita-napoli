"use client";

import { useEffect, useRef, useState } from "react";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

type MeditazioneAudioBarProps = {
  src: string;
  label: string;
  audioKey: string;
  onPlay: (key: string) => void;
  registerAudio: (key: string, el: HTMLAudioElement | null) => void;
};

export function MeditazioneAudioBar({
  src,
  label,
  audioKey,
  onPlay,
  registerAudio,
}: MeditazioneAudioBarProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrubbingRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    registerAudio(audioKey, audio);
    return () => registerAudio(audioKey, null);
  }, [audioKey, registerAudio]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const syncDuration = () => {
      const d = audio.duration;
      if (Number.isFinite(d) && d > 0) {
        setDuration(d);
        return;
      }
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
    const onPlayEvt = () => {
      setPlaying(true);
      onPlay(audioKey);
    };
    const onPause = () => setPlaying(false);

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", syncDuration);
    audio.addEventListener("durationchange", syncDuration);
    audio.addEventListener("loadeddata", syncDuration);
    audio.addEventListener("canplay", syncDuration);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("play", onPlayEvt);
    audio.addEventListener("pause", onPause);
    syncDuration();

    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", syncDuration);
      audio.removeEventListener("durationchange", syncDuration);
      audio.removeEventListener("loadeddata", syncDuration);
      audio.removeEventListener("canplay", syncDuration);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("play", onPlayEvt);
      audio.removeEventListener("pause", onPause);
    };
  }, [audioKey, onPlay]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setPlaying(false);
      }
    } else {
      audio.pause();
    }
  };

  const seekTo = (time: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const max =
      Number.isFinite(audio.duration) && audio.duration > 0
        ? audio.duration
        : duration;
    if (!(max > 0) || !Number.isFinite(time)) return;
    const next = Math.min(Math.max(time, 0), max);
    audio.currentTime = next;
    setCurrent(next);
  };

  const timeFromClientX = (clientX: number) => {
    const el = trackRef.current;
    const max = duration > 0 ? duration : 0;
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

  const progress = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;
  const canSeek = duration > 0;

  return (
    <div className="meditazione-audio-bar">
      <audio ref={audioRef} src={src} preload="metadata" playsInline />

      <button
        type="button"
        className="meditazione-audio-bar__play"
        onClick={togglePlay}
        aria-label={playing ? `Ferma ${label}` : `Avvia ${label}`}
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>

      <div className="min-w-0 flex-1">
        <p className="font-display text-sm font-semibold text-[var(--ink)]">
          {label}
        </p>

        <div className="mt-2 flex items-center gap-2 text-[10px] tabular-nums text-[var(--ink-muted)] sm:text-xs">
          <span className="w-8 shrink-0 text-right">{formatTime(current)}</span>
          <div
            ref={trackRef}
            className={`meditazione-audio-bar__track ${canSeek ? "" : "is-disabled"}`}
            role="slider"
            tabIndex={canSeek ? 0 : -1}
            aria-label={`Posizione ${label}`}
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
            <span
              className="meditazione-audio-bar__fill"
              style={{ width: `${progress}%` }}
            />
            <span
              className="meditazione-audio-bar__thumb"
              style={{ left: `${progress}%` }}
            />
          </div>
          <span className="w-8 shrink-0">{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 translate-x-px" fill="currentColor" aria-hidden>
      <path d="M8 5.5v13l11-6.5-11-6.5z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <rect x="6.5" y="5.5" width="3.5" height="13" rx="1" />
      <rect x="14" y="5.5" width="3.5" height="13" rx="1" />
    </svg>
  );
}
