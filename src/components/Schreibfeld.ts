// Die Logik von Schreibfeld.vue: einen Text gliedern oder sparsam hervorheben. Zuerst gebaut in
// lernapps/deutsch-schreiben-planen-beschreiben (E10, lernapps/apps#1485). Wer kopiert, nennt diese Herkunft.
//
// Modus gliedern: Der Text steht als ein Block da. Das Kind setzt Absätze vor Sätze und wählt eine Überschrift.
// Modus formatieren: Einige Wörter sind fett oder kursiv. Das Kind stellt jedes dieser Wörter auf den richtigen Stil.
// Nichts wird gespeichert oder gesendet.

import { fuellen, mischen, zufall } from "./Zufall.ts";

export type Stil = "normal" | "fett" | "kursiv";

export interface Satz {
  text: string;
  /** Beginnt vor diesem Satz ein Absatz? ja, nein oder kann. Beim ersten Satz ohne Wirkung. */
  grenze?: string | undefined;
}

export interface Ueberschrift {
  text: string;
  richtig?: boolean | undefined;
  /** Rückmeldung, wenn diese falsche Überschrift gewählt ist. */
  hinweis?: string | undefined;
}

export interface Wort {
  /** Der Index des Satzes (ab 0). */
  satz: number;
  /** Das Wort, wie es im Satz steht (beim ersten Vorkommen). */
  wort: string;
  start: string;
  ziel: string;
  /** Rückmeldung bei falschem Stil, ohne die Lösung zu nennen. */
  hinweis: string;
}

export interface Blatt {
  /** @verbatim */
  id: string;
  auftrag: string;
  saetze: Satz[];
  ueberschriften?: Ueberschrift[] | undefined;
  woerter?: Wort[] | undefined;
}

export interface Texte {
  ueberschrift: string;
  absatz: string;
  keinAbsatz: string;
  fett: string;
  kursiv: string;
  normal: string;
  werkzeug: string;
  rueckgaengig: string;
  /** Mit {satz}. */
  zuViel: string;
  zuWenig: string;
  /** Mit {wort}, {hinweis}. */
  stil: string;
  unbeantwortet: string;
}

export interface Props {
  blaetter: Blatt[];
  /** Die Blätter dieser Übung, durch Komma getrennt; leer: alle. @verbatim */
  auswahl?: string | undefined;
  texte: Texte;
}

export interface Task {
  blatt: string;
  /** Die Reihenfolge der Überschriften (Indizes). */
  wahl: number[];
  /** Sätze, vor denen ein Absatz stehen muss, darf oder nicht darf. */
  muss: number[];
  darf: number[];
  richtig: number;
  start: Record<string, string>;
  ziel: Record<string, string>;
}

export interface Answer {
  /** Vor diesen Sätzen (Index ab 1) steht ein Absatz. */
  absaetze: number[];
  /** Index der gewählten Überschrift, -1: keine. */
  ueberschrift: number;
  /** Je hervorhebbarem Wort (Index in `woerter`) der Stil. */
  stile: Record<string, string>;
}

export const blattVon = (props: Props, id: string) => props.blaetter.find((b) => b.id === id);

export const anfang = (task: Task): Answer => ({ absaetze: [], ueberschrift: -1, stile: { ...task.start } });

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const nur = (props.auswahl ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const blaetter = nur.length === 0 ? props.blaetter : props.blaetter.filter((b) => nur.includes(b.id));
  const blatt = blaetter[Math.floor(next() * blaetter.length)] as Blatt;
  const ueber = blatt.ueberschriften ?? [];
  const woerter = blatt.woerter ?? [];
  return {
    blatt: blatt.id,
    wahl: mischen(
      ueber.map((_, i) => i),
      next,
    ),
    muss: blatt.saetze.flatMap((s, i) => (i > 0 && s.grenze === "ja" ? [i] : [])),
    darf: blatt.saetze.flatMap((s, i) => (i > 0 && s.grenze === "kann" ? [i] : [])),
    richtig: ueber.findIndex((u) => u.richtig === true),
    start: Object.fromEntries(woerter.map((w, i) => [String(i), w.start])),
    ziel: Object.fromEntries(woerter.map((w, i) => [String(i), w.ziel])),
  };
}

const absatzFehler = (task: Task, a: Answer) => ({
  zuViel: a.absaetze.filter((i) => !task.muss.includes(i) && !task.darf.includes(i)),
  zuWenig: task.muss.filter((i) => !a.absaetze.includes(i)),
});

const stilFehler = (task: Task, a: Answer) => Object.keys(task.ziel).filter((i) => a.stile[i] !== task.ziel[i]);

export function check(task: Task, answer: Answer | undefined): boolean {
  if (!answer || !Array.isArray(answer.absaetze) || typeof answer.stile !== "object") return false;
  const f = absatzFehler(task, answer);
  return (
    f.zuViel.length === 0 &&
    f.zuWenig.length === 0 &&
    answer.ueberschrift === task.richtig &&
    stilFehler(task, answer).length === 0
  );
}

export function solution(task: Task): Answer {
  return { absaetze: [...task.muss], ueberschrift: task.richtig, stile: { ...task.ziel } };
}

export function wrong(task: Task): Answer {
  const a = solution(task);
  if (task.muss.length > 0) a.absaetze = task.muss.slice(1);
  else {
    const erste = Object.keys(task.ziel)[0] as string;
    a.stile[erste] = task.ziel[erste] === "normal" ? "fett" : "normal";
  }
  return a;
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (!answer) return undefined;
  const blatt = blattVon(props, task.blatt);
  const f = absatzFehler(task, answer);
  if (f.zuViel.length > 0) {
    return fuellen(props.texte.zuViel, { satz: blatt?.saetze[f.zuViel[0] as number]?.text ?? "" });
  }
  if (f.zuWenig.length > 0) return props.texte.zuWenig;
  if (answer.ueberschrift !== task.richtig) return blatt?.ueberschriften?.[answer.ueberschrift]?.hinweis;
  const s = stilFehler(task, answer)[0];
  if (s === undefined) return undefined;
  const wort = blatt?.woerter?.[Number(s)];
  return fuellen(props.texte.stil, { wort: wort?.wort ?? "", hinweis: wort?.hinweis ?? "" });
}

export const unanswered = (props: Props, _lang?: string) => props.texte.unbeantwortet;

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const blatt = blattVon(props, task.blatt);
  const saetze = blatt?.saetze ?? [];
  const woerter = blatt?.woerter ?? [];
  const ueber = blatt?.ueberschriften ?? [];
  const stilName = (s: string) => (s === "fett" ? props.texte.fett : s === "kursiv" ? props.texte.kursiv : "normal");
  const loesung = [
    ...(task.richtig >= 0 ? [`${props.texte.ueberschrift}: ${ueber[task.richtig]?.text ?? ""}`] : []),
    ...(task.muss.length > 0 ? [`${props.texte.absatz}: ${task.muss.map((i) => saetze[i]?.text).join(" / ")}`] : []),
    ...woerter.map((w, i) => `${w.wort}: ${stilName(task.ziel[String(i)] ?? "normal")}`),
  ];
  return {
    task: [
      blatt?.auftrag ?? "",
      "",
      saetze.map((s) => s.text).join(" "),
      ...(ueber.length > 0 ? ["", ...task.wahl.map((i) => `- ${ueber[i]?.text ?? ""}`)] : []),
      ...(woerter.length > 0 ? ["", woerter.map((w) => `${w.wort} (${stilName(w.start)})`).join(", ")] : []),
    ].join("\n"),
    solution: loesung.join("\n\n"),
  };
}

export const about = {
  task: "Ein Text steht in einem Schreibfeld. Das Kind setzt Absätze vor Sätze und wählt eine Überschrift, oder es stellt hervorgehobene Wörter auf den richtigen Stil (fett, kursiv, normal). Ein Schritt lässt sich rückgängig machen. Dann drückt es „Prüfen“.",
  answer: "Die Stellen der Absätze, die Überschrift und der Stil jedes hervorhebbaren Worts.",
  correct:
    "Richtig, wenn die Absätze bei neuen Gedanken stehen, die Überschrift passt und nur Wichtiges hervorgehoben ist.",
  mistakes: ["Einen neuen Gedanken nicht in einen eigenen Absatz gesetzt, oder zu viel hervorgehoben."],
};
