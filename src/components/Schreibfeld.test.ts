import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import raw from "../data/schreibfeld.yaml?raw";
import { anfang, check, describe, generate, reason, solution, wrong, type Props } from "./Schreibfeld.ts";

const blaetter = parse(raw) as Props["blaetter"];
const texte: Props["texte"] = {
  ueberschrift: "Überschrift",
  absatz: "Absatz",
  keinAbsatz: "Kein Absatz",
  fett: "fett",
  kursiv: "kursiv",
  normal: "normal",
  werkzeug: "Werkzeug",
  rueckgaengig: "Zurück",
  zuViel: "Vor „{satz}“ kein Absatz.",
  zuWenig: "Zu wenig Absätze.",
  stil: "„{wort}“: {hinweis}",
  unbeantwortet: "Wähle.",
};

test("Lösung richtig, falsche Antwort und unveränderter Start falsch, jede Meldung da", () => {
  for (const b of blaetter) {
    const props: Props = { blaetter, auswahl: b.id, texte };
    for (let seed = 1; seed <= 50; seed++) {
      const task = generate(seed, props);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(check(task, anfang(task))).toBe(false);
      expect(reason(task, wrong(task), props)).toBeTruthy();
      expect(describe(task, props).solution.length).toBeGreaterThan(10);
    }
  }
});

test("jede zulässige Wahl der Kann-Absätze gilt, ein Nein-Absatz nicht", () => {
  for (const b of blaetter) {
    const task = generate(1, { blaetter, auswahl: b.id, texte });
    const a = solution(task);
    for (const i of task.darf) expect(check(task, { ...a, absaetze: [...a.absaetze, i].sort() })).toBe(true);
    b.saetze.forEach((s, i) => {
      if (i > 0 && s.grenze === "nein") expect(check(task, { ...a, absaetze: [...a.absaetze, i] })).toBe(false);
    });
  }
});

test("Daten: jedes Wort steht in seinem Satz, falsche Überschriften haben einen Hinweis", () => {
  for (const b of blaetter) {
    for (const w of b.woerter ?? []) expect(b.saetze[w.satz]?.text).toContain(w.wort);
    for (const u of b.ueberschriften ?? []) expect(u.richtig === true || !!u.hinweis).toBe(true);
    if (b.ueberschriften) expect(b.ueberschriften.filter((u) => u.richtig).length).toBe(1);
  }
});
