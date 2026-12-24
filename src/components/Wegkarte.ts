// Die Logik von Wegkarte.vue: den falschen Satz in einer Wegbeschreibung finden. Zuerst gebaut in
// lernapps/deutsch-schreiben-planen-beschreiben (E10, lernapps/apps#1485). Wer kopiert, nennt diese Herkunft.
//
// Ein Stadtplan aus 5 × 5 Kreuzungen. Der Weg geht vom Start nach oben, biegt zweimal ab und endet am Ziel. Die
// Beschreibung hat fünf Sätze; genau einer passt nicht zum Weg (falsche Richtung oder falscher Ort). Antwort: die
// Nummer dieses Satzes.

import { fuellen, mischen, zufall } from "./Zufall.ts";

export interface Ort {
  /** @verbatim */
  id: string;
  /** Kurzer Name auf der Karte. */
  name: string;
  /** „bis zum Brunnen“, „bis zur Kirche“. */
  bis: string;
  /** „der Brunnen“, „die Kirche“. */
  der: string;
}

export interface Texte {
  frage: string;
  start: string;
  geh: string;
  links: string;
  rechts: string;
  /** Mit {richtung}. */
  abbiegen: string;
  /** Mit {ort}. */
  ziel: string;
  /** Mit {n}. */
  meldung: string;
  unbeantwortet: string;
  /** Mit {orte}. */
  karte: string;
}

export interface Props {
  orte: Ort[];
  texte: Texte;
}

export type Richtung = "links" | "rechts";
export interface Punkt {
  x: number;
  y: number;
}

export interface Task {
  /** Start, erste Abzweigung, zweite Abzweigung, Ziel. */
  weg: Punkt[];
  /** Orte auf der Karte: die drei am Weg und zwei weitere. */
  orte: { id: string; x: number; y: number }[];
  saetze: string[];
  /** Nummer des falschen Satzes (1 bis 5). */
  falsch: number;
}

export type Answer = number;

export const GROESSE = 5;

/** Blickrichtungen: 0 oben, 1 rechts, 2 unten, 3 links. */
const schritt = [
  { x: 0, y: -1 },
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: -1, y: 0 },
];
export const drehe = (r: number, wohin: Richtung) => (r + (wohin === "rechts" ? 1 : 3)) % 4;
const innen = (p: Punkt) => p.x >= 0 && p.y >= 0 && p.x < GROESSE && p.y < GROESSE;
const gehe = (p: Punkt, r: number, n: number): Punkt => ({ x: p.x + schritt[r]!.x * n, y: p.y + schritt[r]!.y * n });

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const ganz = (n: number) => Math.floor(next() * n);
  const richtung = (): Richtung => (next() < 0.5 ? "links" : "rechts");
  let weg: Punkt[] = [];
  let abbiegen: Richtung[] = [];
  for (let versuch = 0; versuch < 100; versuch++) {
    const start = { x: 1 + ganz(GROESSE - 2), y: GROESSE - 1 };
    const d1 = richtung();
    const d2 = richtung();
    const p1 = gehe(start, 0, 1 + ganz(3));
    const r1 = drehe(0, d1);
    const p2 = gehe(p1, r1, 1 + ganz(3));
    const r2 = drehe(r1, d2);
    const p3 = gehe(p2, r2, 1 + ganz(3));
    if ([p1, p2, p3].every(innen)) {
      weg = [start, p1, p2, p3];
      abbiegen = [d1, d2];
      break;
    }
  }
  const [, p1, p2, p3] = weg as [Punkt, Punkt, Punkt, Punkt];
  const namen = mischen(props.orte, next);
  const [a, b, c, d, e] = namen as [Ort, Ort, Ort, Ort, Ort];
  // Zwei weitere Orte abseits des Wegs
  const belegt = (p: Punkt) =>
    weg.some((q, i) => {
      const n = weg[i + 1];
      return (
        n !== undefined &&
        p.x >= Math.min(q.x, n.x) &&
        p.x <= Math.max(q.x, n.x) &&
        p.y >= Math.min(q.y, n.y) &&
        p.y <= Math.max(q.y, n.y)
      );
    });
  const frei: Punkt[] = [];
  for (let x = 0; x < GROESSE; x++) for (let y = 0; y < GROESSE; y++) if (!belegt({ x, y })) frei.push({ x, y });
  const [f1, f2] = mischen(frei, next) as [Punkt, Punkt];
  const t = props.texte;
  // Satz 4 verlangt den Blick aus der Laufrichtung (der typische Fehler), darum kommt er öfter.
  const falsch = ganz(2) === 0 ? 4 : ([1, 2, 3, 5][ganz(4)] as number);
  const andere = (r: Richtung) => (r === "links" ? "rechts" : "links");
  const dir = (i: number, satz: number) => t[falsch === satz ? andere(abbiegen[i]!) : abbiegen[i]!];
  const saetze = [
    `${t.geh} ${falsch === 1 ? d.bis : a.bis}.`,
    fuellen(t.abbiegen, { richtung: dir(0, 2) }),
    `${t.geh} ${falsch === 3 ? e.bis : b.bis}.`,
    fuellen(t.abbiegen, { richtung: dir(1, 4) }),
    fuellen(t.ziel, { ort: falsch === 5 ? e.der : c.der }),
  ];
  return {
    weg,
    orte: [
      { id: a.id, x: p1.x, y: p1.y },
      { id: b.id, x: p2.x, y: p2.y },
      { id: c.id, x: p3.x, y: p3.y },
      { id: d.id, x: f1.x, y: f1.y },
      { id: e.id, x: f2.x, y: f2.y },
    ],
    saetze,
    falsch,
  };
}

export const check = (task: Task, answer: Answer | undefined): boolean => answer === task.falsch;
export const solution = (task: Task): Answer => task.falsch;
export const wrong = (task: Task): Answer => (task.falsch % 5) + 1;

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === task.falsch) return undefined;
  return fuellen(props.texte.meldung, { n: answer });
}

export const unanswered = (props: Props, _lang?: string) => props.texte.unbeantwortet;

export function kartenText(task: Task, props: Props): string {
  const name = (id: string) => props.orte.find((o) => o.id === id)?.name ?? id;
  const lage = (p: Punkt) => `Spalte ${p.x + 1}, Reihe ${p.y + 1}`;
  const teile = [
    `${props.texte.start}: ${lage(task.weg[0]!)}`,
    ...task.orte.map((o) => `${name(o.id)}: ${lage(o)}`),
    `Weg: ${task.weg.map(lage).join(" – ")}`,
  ];
  return fuellen(props.texte.karte, { orte: teile.join("; ") });
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  return {
    task: [props.texte.frage, "", kartenText(task, props), "", ...task.saetze.map((s, i) => `${i + 1}. ${s}`)].join(
      "\n",
    ),
    solution: `Satz ${task.falsch} passt nicht zum Weg.`,
  };
}

export const about = {
  task: "Auf einem Stadtplan ist ein Weg eingezeichnet. Darunter stehen fünf Sätze einer Wegbeschreibung. Das Kind wählt den Satz, der nicht zum Weg passt. Dann drückt es „Prüfen“.",
  answer: "Die Nummer des falschen Satzes.",
  correct: "Richtig, wenn der gewählte Satz nicht zum eingezeichneten Weg passt.",
  mistakes: ["Links und rechts von der Karte aus statt aus der Laufrichtung gelesen."],
};
