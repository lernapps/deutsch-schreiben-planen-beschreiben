import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import raw from "../data/bildsaetze.yaml?raw";

const saetze = parse(raw) as { art: string; merkmal: string; wert: string; genau: string }[];

test("jedes Merkmal hat mindestens zwei Werte mit verschiedenen Sätzen", () => {
  for (const art of ["tasche", "person"]) {
    const merkmale = new Set(saetze.filter((s) => s.art === art).map((s) => s.merkmal));
    expect(merkmale.size).toBeGreaterThanOrEqual(3);
    for (const m of merkmale) {
      const werte = saetze.filter((s) => s.art === art && s.merkmal === m);
      expect(werte.length).toBeGreaterThanOrEqual(2);
      expect(new Set(werte.map((w) => w.genau)).size).toBe(werte.length);
    }
  }
});
