import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import raw from "../data/orte.yaml?raw";
import { check, drehe, generate, reason, solution, wrong, type Props } from "./Wegkarte.ts";

const orte = parse(raw) as Props["orte"];
const props: Props = {
  orte,
  texte: {
    frage: "Welcher Satz passt nicht?",
    start: "Start",
    geh: "Geh geradeaus",
    links: "links",
    rechts: "rechts",
    abbiegen: "Bieg dort {richtung} ab.",
    ziel: "Geh geradeaus. Am Ende steht {ort}.",
    meldung: "Satz {n} passt.",
    unbeantwortet: "Wähle.",
    karte: "Plan: {orte}",
  },
};

test("viele Startwerte: Weg im Plan, genau ein falscher Satz, Richtungen stimmen mit dem Weg", () => {
  for (let seed = 1; seed <= 500; seed++) {
    const task = generate(seed, props);
    expect(task.weg).toHaveLength(4);
    for (const p of [...task.weg, ...task.orte]) expect(p.x >= 0 && p.x < 5 && p.y >= 0 && p.y < 5).toBe(true);
    expect(new Set(task.orte.map((o) => `${o.x}/${o.y}`)).size).toBe(5);
    const r = (i: number) => {
      const a = task.weg[i]!;
      const b = task.weg[i + 1]!;
      return b.x > a.x ? 1 : b.x < a.x ? 3 : b.y > a.y ? 2 : 0;
    };
    expect(r(0)).toBe(0);
    [1, 2].forEach((i) => {
      const satz = i * 2;
      const gesagt = task.saetze[satz - 1]!.includes("links") ? "links" : "rechts";
      expect(drehe(r(i - 1), gesagt) === r(i)).toBe(task.falsch !== satz);
    });
    const ortAm = (p: { x: number; y: number }) =>
      orte.find((o) => o.id === task.orte.find((q) => q.x === p.x && q.y === p.y)!.id)!;
    expect(task.saetze[0]!.includes(ortAm(task.weg[1]!).bis)).toBe(task.falsch !== 1);
    expect(task.saetze[2]!.includes(ortAm(task.weg[2]!).bis)).toBe(task.falsch !== 3);
    expect(task.saetze[4]!.includes(ortAm(task.weg[3]!).der)).toBe(task.falsch !== 5);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), props)).toContain("passt");
  }
});
