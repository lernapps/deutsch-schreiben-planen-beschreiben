---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Schreiben planen, beschreiben, berichten“ (lernapps/apps#1485), `strand: deutsch/schreiben`, nur Deutsch.

## Curriculum

Deutsch, Gymnasium, erste Stufe (Stufe nur intern nennen, nie in Texten der App: gemeinsame Regeln, Nachtrag 1).
Orientierung: KMK-Bildungsstandards Deutsch ESA/MSA, Fassung 23.06.2022, Kapitel 4.2 Schreiben (S. 24–27),
<https://www.kmk.org/fileadmin/Dateien/veroeffentlichungen_beschluesse/2022/2022_06_23-Bista-ESA-MSA-Deutsch.pdf>.
Reihenfolge und Zuschnitt: Issue lernapps/apps#1485 und Lernlandkarte.

## Competencies

| Kapitel / Seite | Baustein | Ich kann … |
|---|---|---|
| ziel/wer-liest, ziel/passend-schreiben | schreibziel-und-adressat | vor dem Schreiben klären, für wen und wozu ich schreibe, und meinen Text danach ausrichten |
| plan/sammeln, plan/schreibplan | schreibplan | Ideen mit Cluster oder Mindmap sammeln und daraus einen Schreibplan machen |
| rechner/gliedern, rechner/formatieren | textverarbeitung | mit einem Textverarbeitungsprogramm einen Text schreiben, gliedern und formatieren |
| ueberarbeiten/checkliste, ueberarbeiten/von-anderen | texte-ueberarbeiten | einen Text mit einer Checkliste, der Textlupe oder in einer Schreibkonferenz überarbeiten |
| beschreiben/gegenstand | gegenstand-beschreiben | einen Gegenstand oder ein Tier sachlich, genau und in sinnvoller Reihenfolge beschreiben |
| beschreiben/person | personenbeschreibung | eine Person nach Gesamteindruck, Einzelheiten und Besonderheiten beschreiben |
| anleiten/weg | wegbeschreibung | einen Weg so beschreiben, dass andere ihn finden |
| anleiten/vorgang | vorgangsbeschreibung | einen Vorgang Schritt für Schritt beschreiben |
| berichten/w-fragen, berichten/sachlich | bericht | über ein Ereignis sachlich und in zeitlicher Reihenfolge berichten und dabei die W-Fragen beantworten |

`berichten/das-brauchst-du` wiederholt `deutsch/tempus-praesens-praeteritum` (Explainer Zeitformen).

## Content structure

Sieben Kapitel = sieben Fragen der Checkliste. Seite: Abschnitte `einstieg` (erst eine Aufgabe, dann die Erklärung),
`regel` (Prinzip, Beispiel, Gegenbeispiel, typischer Fehler, Merke), `uebung` (mindestens vier Übungen, leicht nach
schwer, mindestens eine feste Frage). Feste Folge jeder Übungsseite (Nachtrag 4): erkennen, dann anwenden, dann ein
Grenzfall, dann offen (`open-task` am Seitenende). Keine Frage darf sich an Länge, Wortlaut oder einer unsinnigen
falschen Antwort lösen lassen. Die letzte Seite eines Kapitels (und manche davor) endet mit Abschnitt `schreiben`: `open-task`
mit Checkliste und Musterlösung. Höchstens 350 Wörter Lesetext je Seite.

## Terminology

Anrede „du“. Schreibfahrplan, Station (1 Ziel und Adressat, 2 Plan, 3 Schreiben, 4 Überarbeiten), Adressat
(„wer liest“), Ziel (informieren, anleiten, um etwas bitten, unterhalten), Schreibplan, Cluster, Mindmap, Checkliste,
sachlich, wertend, Präsens, Präteritum (Fachausdrücke wie KMK). Kein bestimmtes Textprogramm.

## Exercise patterns

- **Wählen**: `single-choice` oder `generated` (≥ 4 Antworten). Richtige Stelle wechselt; gleich viele Angebote.
  Beispiel `ziel/wer-liest#wer-liest-ziel`.
- **Sortieren** (`Sortieren`, `src/data/sortieren.yaml`): Karten in Fächer; jede Runde hat mindestens einen
  Grenzfall, den die Rückmeldung erklärt.
- **Ordnen** (`Ordnen`): gemischte Sätze; jede zulässige Vertauschung gilt (Test).
- **Prüfen** (`Checkliste`): Mustertext mit 1–2 Mängeln, Urteil und Stelle je Frage. In `checktexte.yaml` fügt
  `neu: true` einen Störsatz ein, statt einen Kernsatz zu ersetzen; `offen` nennt Fragen, bei denen jedes Urteil über
  diesen Satz gilt. Kein Mangel als Wortsalat oder Signalwort: echte Kinderfehler.
- **Schreiben**: `open-task` mit `points` und `solution`.
  Stoff neu (nicht aus der Übung davor), Notizen ungeordnet.
- Jede Frage der Checkliste wird in ihrem Kapitel geübt. Generierte Fragen dazu: Welcher Satz fällt aus der Form
  (`schritte.yaml`), sachlich und Präteritum als zwei Proben (`praeteritum.yaml`), Oberbegriff, genaues Formwort,
  Stil eines Wortes.
- Weitere Komponenten: `Schreibfeld` (gliedern, hervorheben; `src/data/schreibfeld.yaml`), `Bildsaetze` mit
  `Zeichnung` (Sätze zur Zeichnung: genau, ungenau, wertend, stimmt nicht; `bildsaetze.yaml`, `bildnamen.yaml`),
  `Wegkarte` (falschen Satz finden; `orte.yaml`), `Zeitstrahl` (Modus `bericht`: `berichte.yaml`),
  `Schreibfahrplan(Anzeige)`, `ChecklisteAnzeige`.
- Kopien mit Herkunft im Kopf: `Schreibfahrplan*` (deutsch-maerchen-fabeln-sagen), `Checkliste*`
  (deutsch-satzzeichen), `Zeitstrahl`, `Satzbaukasten*`, `Wortarten` und ihre Daten (deutsch-zeitformen).
  Erweiterungen im Kopf nennen; `zeitmeldungen.yaml` sind die Texte des Zeitstrahls.
- Absurde Beispiele sind selten, grammatisch richtig, ohne Gewalt, Beleidigung oder echte Personen.

## Figures

Zeichnungen nur als eigene SVG (Komponenten `Zeichnung`, `Wegkarte`), erfundene Figuren, keine Fotos. Farbe nie das
einzige Merkmal. Bilder von Personen werten keine Körper.

## Sources

KMK-Bildungsstandards (oben), Lernlandkarte <https://lernapps.net/apps/map/deutsch/>, Amtliches Regelwerk des Rats für
deutsche Rechtschreibung (bei Schreibweisen und Zeichen), DWDS für Präteritumformen. Alle Texte selbst geschrieben.

## Adding a chapter or round

1. Ordner `src/<kapitel>/` mit `chapter.yaml`, Kapitel in `src/app.yaml`. 2. Seiten nach „Content structure“.
3. Kartendaten in `src/data/`, Frage in `src/data/checkfragen.yaml`. Dann 1 bis 3 ihrer Übungen in `selfAssessment` (`chapter.yaml`) aufnehmen, wie Skill
`lernapps-explainer-self-assessment` sagt. 4. `npx vp build`, `npx --no -- lernapps check`,
commit.

## Rules learned from mistakes

- Aus Welle 1: richtige Option nicht immer an derselben Stelle; Ablenker aus demselben Text; nichts vormarkiert.
- Die richtige Antwort ist nicht die längste oder die einzige vollständige (`Zufall.test.ts` prüft Stellen und Länge).
  Alle Einzelwahlfragen haben vier Optionen.
- Jede Rückmeldung nennt eine Prüffrage, nicht die Lösung; jeder Grenzfall wird nach richtiger Lösung erklärt.
