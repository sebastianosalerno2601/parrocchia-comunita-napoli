/** Coordinamento audio: un solo brano alla volta nella sezione Avvento. */

export const MEDITAZIONE_PAUSE_CE_TEMPO = "meditazione:pause-ce-tempo";
export const MEDITAZIONE_PAUSE_GIORNALIERI = "meditazione:pause-giornalieri";

export function pauseCeTempo() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(MEDITAZIONE_PAUSE_CE_TEMPO));
}

export function pauseGiornalieri() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(MEDITAZIONE_PAUSE_GIORNALIERI));
}
