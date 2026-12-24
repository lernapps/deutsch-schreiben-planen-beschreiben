import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import checkfragen from "../data/checkfragen.yaml?raw";
import checktexte from "../data/checktexte.yaml?raw";
import meldungen from "../data/meldungen.yaml?raw";
import { check, describe, generate, reason, solution, wrong, type PropsCheckliste } from "./Checkliste.ts";

const fragen = parse(checkfragen) as PropsCheckliste["fragen"];
const vorlagen = parse(checktexte) as PropsCheckliste["vorlagen"];
const texte = parse(meldungen) as PropsCheckliste["texte"];

test("viele Startwerte: Lösung richtig, übersehener Mangel falsch mit Meldung, ein bis zwei Mängel", () => {
  for (const v of vorlagen) {
    const props: PropsCheckliste = { fragen, vorlagen, bisKapitel: 7, auswahl: v.id, texte };
    for (let seed = 1; seed <= 200; seed++) {
      const task = generate(seed, props);
      const gefragt = new Set(task.maengel.map((m) => m.frage));
      expect(gefragt.size).toBeGreaterThanOrEqual(1);
      expect(gefragt.size).toBeLessThanOrEqual(2);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), props)).toContain("Frage");
      expect(describe(task, props).solution).toContain("erfüllt");
      for (const m of task.maengel) expect(task.saetze[m.satz - 1]).toBeTruthy();
    }
  }
});

test("Daten: jeder Mangel liegt in einem Satz und gehört zu einer Frage des Textes", () => {
  for (const v of vorlagen) {
    for (const m of v.maengel) {
      expect(v.fragen).toContain(m.frage);
      expect(m.satz).toBeGreaterThanOrEqual(1);
      expect(m.satz).toBeLessThanOrEqual(v.saetze.length + (m.neu ? 1 : 0));
    }
    for (const f of v.fragen) expect(v.maengel.some((m) => m.frage === f)).toBe(true);
  }
});
