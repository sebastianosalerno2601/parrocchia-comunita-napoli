/** Testo della canzone fissa «C'è Tempo» (player nuvola). */
export const CANZONE_CE_TEMPO_TESTO = `Dicono che c'è un tempo per seminare
E uno che hai voglia ad aspettare
Un tempo sognato che viene di notte
E un altro di giorno, teso, come un lino a sventolare
C'è un tempo negato e uno segreto
Un tempo distante che è roba degli altri
Un momento che era meglio partire
E quella volta che noi due era meglio parlarci
C'è un tempo perfetto per fare silenzio
Guardare il passaggio del sole d'estate
E saper raccontare ai nostri bambini quando
È l'ora muta delle fate
C'è un giorno che ci siamo perduti
Come smarrire un anello in un prato
E c'era tutto un programma futuro che
Che non abbiamo avverato
È tempo che sfugge, niente paura
Che prima o poi ci riprende
Perché c'è tempo, c'è tempo c'è tempo, c'è tempo
Per questo mare infinito di gente
Dio, è proprio tanto che piove
E da un anno non torno
Da mezz'ora sono qui arruffato
Dentro una sala d'aspetto di un tram che non viene
Non essere gelosa di me, della mia vita
Non essere gelosa di me
Non essere mai gelosa di me
C'è un tempo d'aspetto, come dicevo
Qualcosa di buono che verrà
Un attimo fotografato, dipinto, segnato
E quello dopo perduto via
Senza nemmeno voler sapere come sarebbe stata
La sua fotografia
C'è un tempo bellissimo, tutto sudato
Una stagione ribelle
L'istante in cui scocca l'unica freccia
Che arriva alla volta celeste e trafigge le stelle
È il giorno che tutta la gente
Si tende la mano
Ed è il medesimo istante per tutti che sarà benedetto,
Io credo da molto lontano
È il tempo che è finalmente
O quando ci si capisce
Un tempo in cui mi vedrai accanto a te nuovamente
Mano alla mano
E che buffi saremo
Se non ci avranno nemmeno
Avvisato
Dicono che c'è un tempo per seminare
E uno più lungo per aspettare
Io dico che c'era un tempo sognato
Che bisognava sognare`;

export const CANZONE_CE_TEMPO_SRC = "/music-meditation/ce-tempo.mp3";

export const CANZONE_CE_TEMPO_TITOLO = "C'è Tempo";

/**
 * Meditazioni quotidiane (audio + foto).
 *
 * Finestra (Europe/Rome): la meditazione del giorno D vale
 * da (D-1) ore 21:00 fino a D ore 21:00 (poi esce quella di D+1).
 * Esempio: meditazione 30/11 → dal 29/11 21:00 al 30/11 21:00.
 *
 * `id` = giorno della meditazione (YYYY-MM-DD);
 * `unlockAt` = inizio finestra = (D-1)T21:00.
 * Restano in elenco anche dopo (dalla più recente).
 */
export type MeditazioneAudio = {
  src: string;
  etichetta: string;
};

export type MeditazioneGiorno = {
  id: string;
  /** Inizio pubblicazione: (D-1) alle 21:00 — es. 30/11 → 2026-11-29T21:00:00+01:00 */
  unlockAt: string;
  titolo: string;
  audio: MeditazioneAudio[];
  immagini: string[];
  testo?: string;
};

export const MEDITAZIONI_GIORNI: MeditazioneGiorno[] = [
  {
    id: "2026-11-27",
    unlockAt: "2026-11-26T21:00:00+01:00",
    titolo: "Prima meditazione d'avvento",
    audio: [
      {
        src: "/meditazioni/meditazione-27-novembre-2026-1parte.mp4",
        etichetta: "Prima parte meditazione 27 novembre",
      },
      {
        src: "/meditazioni/meditazione-27-novembre-2026-2parte.mp4",
        etichetta: "Seconda parte meditazione 27 novembre",
      },
    ],
    immagini: [
      "/meditazioni/foto-meditazioni/venerdi-27-novembre-1foto.jpeg",
      "/meditazioni/foto-meditazioni/venerdi-27-novembre-2foto.jpeg",
    ],
  },
  {
    id: "2026-11-28",
    unlockAt: "2026-11-27T21:00:00+01:00",
    titolo: "Preparazione all'avvento",
    audio: [
      {
        src:
          "/meditazioni/" +
          encodeURIComponent(
            "Preparazione avvento sabato 28 novembre 1.m4a.mp4",
          ),
        etichetta: "Prima parte meditazione 28 novembre",
      },
      {
        src:
          "/meditazioni/" +
          encodeURIComponent(
            "Preparazione avvento sabato 28 novembre 2.m4a.mp4",
          ),
        etichetta: "Seconda parte meditazione 28 novembre",
      },
    ],
    immagini: [
      "/meditazioni/foto-meditazioni/foto-meditazioni-venerdi-28-novembre-1foto.jpeg",
    ],
  },
  {
    id: "2026-11-30",
    unlockAt: "2026-11-29T21:00:00+01:00",
    titolo: "Meditazione d'avvento",
    audio: [
      {
        src:
          "/meditazioni/" +
          encodeURIComponent("Meditazione 30 Novembre 2026 audio.mp4"),
        etichetta: "Meditazione 30 novembre",
      },
    ],
    immagini: [
      "/meditazioni/foto-meditazioni/" +
        encodeURIComponent("Meditazione 30 Novembre 2026 prima foto.jpeg"),
      "/meditazioni/foto-meditazioni/" +
        encodeURIComponent("Meditazione 30 Novembre 2026 seconda foto.jpeg"),
    ],
  },
  {
    id: "2026-12-01",
    unlockAt: "2026-11-30T21:00:00+01:00",
    titolo: "Meditazione d'avvento",
    audio: [
      {
        src:
          "/meditazioni/" +
          encodeURIComponent("Meditazione 1 Dicembre 2026 audio.mp4"),
        etichetta: "Meditazione 1 dicembre",
      },
    ],
    immagini: [
      "/meditazioni/foto-meditazioni/" +
        encodeURIComponent("Meditazione 1 Dicembre 2026 prima foto.jpeg"),
      "/meditazioni/foto-meditazioni/" +
        encodeURIComponent("Meditazione 1 Dicembre 2026 seconda foto.jpeg"),
    ],
  },
  {
    id: "2026-12-02",
    unlockAt: "2026-12-01T21:00:00+01:00",
    titolo: "Meditazione d'avvento",
    audio: [
      {
        src: "/meditazioni/meditazione-2-dicembre-audio.mp4",
        etichetta: "Meditazione 2 dicembre",
      },
    ],
    immagini: [
      "/meditazioni/foto-meditazioni/meditazione-2-dicembre-prima-foto.jpeg",
      "/meditazioni/foto-meditazioni/meditazione-2-dicembre-seconda-foto.jpeg",
    ],
  },
  {
    id: "2026-12-03",
    unlockAt: "2026-12-02T21:00:00+01:00",
    titolo: "Meditazione d'avvento",
    audio: [
      {
        src: "/meditazioni/meditazione-3-dicembre-audio.mp4",
        etichetta: "Meditazione 3 dicembre",
      },
    ],
    immagini: [
      "/meditazioni/foto-meditazioni/meditazione-3-dicembre-prima-foto.jpeg",
      "/meditazioni/foto-meditazioni/meditazione-3-dicembre-seconda-foto.jpeg",
    ],
  },
  {
    id: "2026-12-04",
    unlockAt: "2026-12-03T21:00:00+01:00",
    titolo: "Meditazione d'avvento",
    audio: [
      {
        src: "/meditazioni/meditazione-4-dicembre-audio.mp4",
        etichetta: "Meditazione 4 dicembre",
      },
    ],
    immagini: [
      "/meditazioni/foto-meditazioni/meditazione-4-dicembre-prima-foto.jpeg",
      "/meditazioni/foto-meditazioni/meditazione-4-dicembre-seconda-foto.jpeg",
    ],
  },
  {
    id: "2026-12-05",
    unlockAt: "2026-12-04T21:00:00+01:00",
    titolo: "Meditazione d'avvento",
    audio: [
      {
        src: "/meditazioni/meditazione-5-dicembre-audio.mp4",
        etichetta: "Meditazione 5 dicembre",
      },
    ],
    immagini: [
      "/meditazioni/foto-meditazioni/meditazione-5-dicembre-prima-foto.jpeg",
      "/meditazioni/foto-meditazioni/meditazione-5-dicembre-seconda-foto.jpeg",
    ],
  },
  {
    id: "2026-12-06",
    unlockAt: "2026-12-05T21:00:00+01:00",
    titolo: "Domenica d'avvento",
    audio: [],
    immagini: [
      "/meditazioni/foto-meditazioni/meditazione-6-dicembre-prima-foto.jpeg",
    ],
  },
  {
    id: "2026-12-07",
    unlockAt: "2026-12-06T21:00:00+01:00",
    titolo: "Meditazione d'avvento",
    audio: [
      {
        src: "/meditazioni/meditazione-7-dicembre-audio.mp4",
        etichetta: "Meditazione 7 dicembre",
      },
    ],
    immagini: [
      "/meditazioni/foto-meditazioni/meditazione-7-dicembre-prima-foto.jpeg",
      "/meditazioni/foto-meditazioni/meditazione-7-dicembre-seconda-foto.jpeg",
    ],
  },
  {
    id: "2026-12-08",
    unlockAt: "2026-12-07T21:00:00+01:00",
    titolo: "Meditazione d'avvento",
    audio: [
      {
        src: "/meditazioni/meditazione-8-dicembre-audio.mp4",
        etichetta: "Meditazione 8 dicembre",
      },
    ],
    immagini: [
      "/meditazioni/foto-meditazioni/meditazione-8-dicembre-prima-foto.jpeg",
      "/meditazioni/foto-meditazioni/meditazione-8-dicembre-seconda-foto.jpeg",
    ],
  },
  {
    id: "2026-12-09",
    unlockAt: "2026-12-08T21:00:00+01:00",
    titolo: "Meditazione d'avvento",
    audio: [
      {
        src: "/meditazioni/meditazione-9-dicembre-audio.mp4",
        etichetta: "Meditazione 9 dicembre",
      },
    ],
    immagini: [
      "/meditazioni/foto-meditazioni/meditazione-9-dicembre-prima-foto.jpeg",
      "/meditazioni/foto-meditazioni/meditazione-9-dicembre-seconda-foto.jpeg",
    ],
  },
  {
    id: "2026-12-10",
    unlockAt: "2026-12-09T21:00:00+01:00",
    titolo: "Meditazione d'avvento",
    audio: [
      {
        src: "/meditazioni/meditazione-10-dicembre-audio.mp4",
        etichetta: "Meditazione 10 dicembre",
      },
    ],
    immagini: [
      "/meditazioni/foto-meditazioni/meditazione-10-dicembre-prima-foto.jpeg",
      "/meditazioni/foto-meditazioni/meditazione-10-dicembre-seconda-foto.jpeg",
    ],
  },
];


