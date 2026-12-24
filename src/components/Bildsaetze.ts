// Die Logik von Bildsaetze.vue: Sätze zu einer Zeichnung einordnen (genau, ungenau, wertend, stimmt nicht). Zuerst
// gebaut in lernapps/deutsch-schreiben-planen-beschreiben (E10, lernapps/apps#1485). Wer kopiert, nennt diese Herkunft.
//
// Eine Aufgabe zieht für jedes Merkmal einen Wert und fünf Sätze über verschiedene Merkmale. Antwort: je Satz eine Art.

import { fuellen, mischen, zufall } from "./Zufall.ts";

export const arten = ["genau", "vage", "wertet", "falsch"] as const;
export type Art = (typeof arten)[number];

export interface Satz {
  art: string;
  merkmal: string;
  wert: string;
  genau: string;
  vage: string;
  wertet: string;
}

export interface Texte {
  frage: string;
  genau: string;
  vage: string;
  wertet: string;
  falsch: string;
  /** Mit {satz}. */
  meldungGenau: string;
  meldungVage: string;
  meldungWertet: string;
  meldungFalsch: string;
  unbeantwortet: string;
  bildVon: string;
}

export interface Props {
  saetze: Satz[];
  /** tasche oder person */
  motiv: "tasche" | "person";
  /** Namen der Werte für die Bildbeschreibung. */
  namen: { wert: string; name: string }[];
  texte: Texte;
}

export interface Task {
  merkmale: { merkmal: string; wert: string }[];
  karten: { id: string; text: string; art: Art; merkmal: string }[];
}

export type Answer = Record<string, Art>;

const werte = (props: Props, merkmal: string) =>
  props.saetze.filter((s) => s.art === props.motiv && s.merkmal === merkmal);

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const merkmale = [...new Set(props.saetze.filter((s) => s.art === props.motiv).map((s) => s.merkmal))];
  const gewaehlt = merkmale.map((merkmal) => {
    const w = werte(props, merkmal);
    return { merkmal, wert: (w[Math.floor(next() * w.length)] as Satz).wert };
  });
  const n = Math.min(5, merkmale.length);
  const dran = mischen(gewaehlt, next).slice(0, n);
  // drei verschiedene Arten sind sicher, der Rest ist frei gewählt
  const sorten = mischen(arten, next).slice(0, 3) as Art[];
  while (sorten.length < n) sorten.push(arten[Math.floor(next() * arten.length)] as Art);
  const reihen = mischen(sorten, next);
  const karten = dran.map(({ merkmal, wert }, i) => {
    const art = reihen[i] as Art;
    const alle = werte(props, merkmal);
    const hier = alle.find((s) => s.wert === wert) as Satz;
    const andere = mischen(
      alle.filter((s) => s.wert !== wert),
      next,
    )[0] as Satz;
    const text =
      art === "genau" ? hier.genau : art === "vage" ? hier.vage : art === "wertet" ? hier.wertet : andere.genau;
    return { id: merkmal, text, art, merkmal };
  });
  return { merkmale: gewaehlt, karten };
}

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined || answer === null) return false;
  return task.karten.every((k) => answer[k.id] === k.art);
}

export function solution(task: Task): Answer {
  return Object.fromEntries(task.karten.map((k) => [k.id, k.art]));
}

export function wrong(task: Task): Answer {
  const a = solution(task);
  const erste = task.karten[0]!;
  a[erste.id] = arten.find((x) => x !== erste.art)!;
  return a;
}

export function beschreibung(task: Task, props: Props): string {
  const name = (w: string) => props.namen.find((n) => n.wert === w)?.name ?? w;
  return `${props.texte.bildVon} ${task.merkmale.map((m) => name(`${m.merkmal}-${m.wert}`)).join(", ")}`;
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === null) return undefined;
  const k = task.karten.find((x) => answer[x.id] !== x.art);
  if (!k) return undefined;
  // Die Meldung richtet sich nach der gewählten Art; sie nennt, was man prüfen muss, nicht die Lösung.
  const gewaehlt = answer[k.id];
  const meldung =
    gewaehlt === "genau"
      ? props.texte.meldungGenau
      : gewaehlt === "vage"
        ? props.texte.meldungVage
        : gewaehlt === "wertet"
          ? props.texte.meldungWertet
          : props.texte.meldungFalsch;
  return fuellen(meldung, { satz: k.text.replace(/\.$/, "") });
}

export const unanswered = (props: Props, _lang?: string) => props.texte.unbeantwortet;

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  return {
    task: [props.texte.frage, "", beschreibung(task, props), "", ...task.karten.map((k) => `- ${k.text}`)].join("\n"),
    solution: task.karten.map((k) => `- ${k.text} → ${props.texte[k.art]}`).join("\n"),
  };
}

export const about = {
  task: "Unter einer Zeichnung (Tasche oder Kind) stehen Sätze. Zu jedem Satz wählt das Kind: genau, ungenau, wertend oder stimmt nicht. Dann drückt es „Prüfen“.",
  answer: "Je Satz eine Art.",
  correct: "Richtig, wenn jeder Satz die passende Art hat.",
  mistakes: ["Einen wertenden oder ungenauen Satz für genau gehalten, oder einen falschen Satz nicht am Bild geprüft."],
};
