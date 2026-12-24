import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import rawSaetze from "../data/bildsaetze.yaml?raw";
import rawNamen from "../data/bildnamen.yaml?raw";
import { check, describe, generate, reason, solution, wrong, type Props } from "./Bildsaetze.ts";

const saetze = parse(rawSaetze) as Props["saetze"];
const namen = parse(rawNamen) as Props["namen"];
const texte: Props["texte"] = {
  frage: "Wie ist der Satz?",
  genau: "genau",
  vage: "ungenau",
  wertet: "wertend",
  falsch: "stimmt nicht",
  meldungGenau: "„{satz}“: Prüf am Bild.",
  meldungVage: "„{satz}“: Sagt er nichts?",
  meldungWertet: "„{satz}“: Ist das eine Meinung?",
  meldungFalsch: "„{satz}“: Vergleich mit dem Bild.",
  unbeantwortet: "Wähle.",
  bildVon: "Zu sehen:",
};

test("viele Startwerte: genaue Sätze stimmen mit dem Bild, falsche nicht; Lösung richtig; alle Werte benannt", () => {
  for (const motiv of ["tasche", "person"] as const) {
    const props: Props = { saetze, motiv, namen, texte };
    for (let seed = 1; seed <= 200; seed++) {
      const task = generate(seed, props);
      expect(new Set(task.karten.map((k) => k.art)).size).toBeGreaterThanOrEqual(3);
      for (const k of task.karten) {
        const wert = task.merkmale.find((m) => m.merkmal === k.merkmal)!.wert;
        const hier = saetze.find((s) => s.art === motiv && s.merkmal === k.merkmal && s.wert === wert)!;
        if (k.art === "genau") expect(k.text).toBe(hier.genau);
        if (k.art === "falsch") expect(k.text).not.toBe(hier.genau);
      }
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), props)).toBeTruthy();
      for (const m of task.merkmale) expect(namen.some((n) => n.wert === `${m.merkmal}-${m.wert}`)).toBe(true);
      expect(describe(task, props).solution).toContain("→");
    }
  }
});
