import type { Metadata } from "next";
import { MeditazioneCloudPlayer } from "@/components/MeditazioneCloudPlayer";
import { MeditazioniGiornaliere } from "@/components/MeditazioniGiornaliere";

export const metadata: Metadata = {
  title: "Meditazione d'avvento",
  description:
    "Meditazione d'avvento: ascolta «C'è Tempo» e segui i momenti quotidiani di preghiera e riflessione della comunità.",
  alternates: {
    canonical: "/meditazione-avvento",
  },
};

export default function MeditazioneAvventoPage() {
  return (
    <main className="relative mx-auto w-full max-w-5xl flex-1 px-4 pb-28 pt-10 sm:px-6 md:pt-14">
      <MeditazioneCloudPlayer />

      <header className="text-center">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.35em] text-[var(--accent)]">
          Tempo di attesa
        </p>
        <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
          Meditazione d&apos;avvento
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
          Un spazio per ascoltare, fermarsi e preparare il cuore. La canzone
          ti accompagna mentre scorri; ogni sera alle 21:00 esce la meditazione
          del giorno successivo.
        </p>
      </header>

      <section className="mt-14 md:mt-16" aria-labelledby="giorni-heading">
        <h2
          id="giorni-heading"
          className="font-display text-center text-2xl font-semibold text-[var(--ink)] sm:text-3xl"
        >
          Percorso quotidiano
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-center text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
          Alle 21:00 esce la meditazione del giorno dopo (es. il 29 alle 21:00
          quella del 30). Restano tutte consultabili, dalla più recente.
        </p>
        <MeditazioniGiornaliere />
      </section>
    </main>
  );
}
