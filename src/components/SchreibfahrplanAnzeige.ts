// Kopie in lernapps/deutsch-schreiben-planen-beschreiben aus deutsch-maerchen-fabeln-sagen (work, Commit 5ca4f5c), Code unverändert.
// Herkunft: lernapps/deutsch-maerchen-fabeln-sagen, src/components/SchreibfahrplanAnzeige.ts (K-01, Anzeige).
// Die Haltestellen der Anzeige: in ihrer Reihenfolge 1 bis 4, die aktive markiert.

export interface Halt {
  nr: number;
  name: string;
  frage: string;
  aktiv: boolean;
}

export function anzeigeHalte(
  stationen: readonly { nr: number; name: string; frage: string }[],
  aktiv?: number,
): Halt[] {
  return [...stationen].sort((a, b) => a.nr - b.nr).map((s) => ({ ...s, aktiv: s.nr === aktiv }));
}
