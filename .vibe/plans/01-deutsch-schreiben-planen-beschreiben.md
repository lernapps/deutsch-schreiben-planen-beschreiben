---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 8 }
---

# Plan: deutsch-schreiben-planen-beschreiben, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-23. Explore, Plan, Code, Commit.*

## Goal

Kinder klären Ziel und Leser, planen, schreiben und überarbeiten eigene Texte und prüfen mit einer Checkliste, ob ein Text beschreibt, anleitet oder berichtet, wie er soll (lernapps/apps#1485).

## Key decisions

- Archetyp `explainer`, Format 2: Seiten erklären, dazwischen Übungen und eigene Komponenten (Vorgabe Auftrag).
- `strand: deutsch/schreiben` (Vorgabe Issue #1485).
- Branch `work`; Checkpoints beantwortet der Orchestrator.

## Notes

**Bausteine** (alle `deutsch/schreiben`, 5/6, auf lernapps.net noch von keiner App geübt):

| Kap. | Seiten (vorläufig) | Baustein | So kommt das Kind hin | Fehlvorstellung, die die Rückmeldung fängt |
|---|---|---|---|---|
| 1 | Wer liest, und wozu · Passend formulieren | `schreibziel-und-adressat` | Fassungen vergleichen, unpassende Sätze finden | „Ein Text klingt für alle gleich.“ |
| 2 | Ideen sammeln und ordnen · Schreibplan | `schreibplan` | Ideen Ästen zuordnen, fremde streichen, Plan ordnen | „Alles, was mir einfällt, gehört hinein.“ |
| 3 | Gliedern · Formatieren und bearbeiten | `textverarbeitung` | im Schreibfeld selbst gliedern und aufräumen | „Mehr Fett und Schriftarten ist besser.“ |
| 4 | Mit der Checkliste prüfen · Textlupe und Schreibkonferenz | `texte-ueberarbeiten` | Mängeltext Frage für Frage prüfen, bessere Fassung wählen | „Überarbeiten heißt nur Rechtschreibung.“ |
| 5 | Gegenstand · Person | `gegenstand-beschreiben`, `personenbeschreibung` | Sätze ordnen, vage und wertende Wörter ersetzen, zur Zeichnung schreiben | „‚schön‘ beschreibt.“ |
| 6 | Weg · Vorgang | `wegbeschreibung`, `vorgangsbeschreibung` | Weg auf der Karte verfolgen, Schritte ordnen, Lücken finden | „Der Leser weiß schon, was ich meine.“ |
| 7 | Wiederholung Präteritum · W-Fragen und Reihenfolge · Sachlich im Präteritum | `bericht` | W-Fragen zuordnen, Zeitstrahl, Mängelbericht prüfen | „Ein Bericht soll spannend erzählen.“ |

Jedes Kapitel endet mit einer offenen Aufgabe mit Checkliste und Musterlösung.

**Fremde Voraussetzung:** `tempus-praesens-praeteritum` (E03) auf einer Wiederholung vor Kapitel 7.

**Umfang:** alles aus den Kapiteln des Issues. Nicht: Erzählen (E11), Bildbeschreibung und Brief (E20), Satzzeichen (E04), Präteritum neu lehren (E03). Ein bestimmtes Textprogramm wird nicht genannt. Die App prüft, speichert und sendet keine eigenen Texte.

**Komponenten:** kopiert: `Schreibfahrplan` + `SchreibfahrplanAnzeige` (K-01, deutsch-maerchen-fabeln-sagen, `work` 5ca4f5c), `Checkliste` + `ChecklisteAnzeige` (K-02, deutsch-satzzeichen, `work` 4377148), `Zeitstrahl` mit Satzbaukasten (K-12, deutsch-zeitformen, `work` 106ac01). Eigene: `Wegkarte` (Issue); vermutet außerdem ein Schreibfeld (Kapitel 3) und Generatoren für Ideen, Beschreibungen mit gezeichneten Figuren und Vorgänge (Plan).

**Quellen (geöffnet):** Lernlandkarte, Seiten der zehn Bausteine; KMK-Bildungsstandards Deutsch ESA/MSA, Fassung 23.06.2022, S. 24–27 (https://www.kmk.org/fileadmin/Dateien/veroeffentlichungen_beschluesse/2022/2022_06_23-Bista-ESA-MSA-Deutsch.pdf); `.vibe/research-deutsch.md` in lernapps/apps (Einordnung der Bausteine); K-01, K-02, K-12 und Mockups; Code der Vorbild-Apps.

**Ungeprüft:** Amtliches Regelwerk (Adresse beim Rat noch zu finden); Präteritumformen am Wörterbuch (beim Bau der Verbliste).

**Lerner-Check der ganzen App (im Browser, 360 px):** alle Bedienelemente gingen. Behoben: Hinweis zu Frage 3 ohne
Absätze, „Hausmeisterin“ statt Herr Yilmaz, widersprüchliche Ursachen beim Kürbis, „Ziel/Anlass“ als Plan-Stichwort,
Überschrift auf „Passend formulieren“, „Schreibfahrplan“ erklärt, ein Satz zu Station 3, „Falsche Karten: n“.

**Offen:** Die Wiederholungsseite zeigt die Kennung `deutsch/tempus-praesens-praeteritum` (kommt aus der Vorlage);
Präsens und Präteritum werden vor der Wiederholung genannt; Figuren ohne Vorstellung; manche Einstiegsfragen ohne
die Seite lösbar; Zeitstrahl-Sätze teils seltsam; Sammeln ohne gezeichnete Mindmap; Übungen ohne Tutor-Tabelle.

**Fachcheck aller Seiten:** behoben: unklare Pronomen im Kürbisbericht, neuer Stoff zum Schreiben bei den
Vorgängen, Zähneputzen, Titel auf Papier, ruhige unsachliche Sätze, Gesamteindruck bei Personen, Reihenfolge auf der
W-Fragen-Seite, zwei Befehlsbeispiele.

**Offen (Fachcheck):** `gegenstand-wort`, Signalwörter in den Bildsätzen, `checkliste-frage`, `sammeln-oberbegriff`,
einzelne Einstiegs- und Wiederholfragen sind leicht; die Schwierigkeit steigt über die Seiten nicht gleichmäßig.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator: 1. ja (Mustertext + Mängelkatalog). 2. ja (Zeitstrahl ganz kopieren, Modus bericht, nach dem Bau melden). 3. ja zu den Generatoren; Schreibfeld klein (Absätze, Überschrift, fett, kursiv, rückgängig; kopieren/einfügen kann der Browser), Übung ist Gliedern, nichts speichern; über 5 kB gzip vorher fragen.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: Issue #1485: „Ich schreibe in vier Stationen: Ich kläre Ziel und Leser, plane, schreibe und überarbeite.“
- Learners: Issue #1485: Deutsch, Gymnasium, Richtstufe 5-6; Präsens und Präteritum sind bekannt (E03).
- Model and focus: Auftrag des Orchestrators: Apps der Welle 1 als Vorbild; Übungen nicht trivial, leicht nach schwer, offene Aufgabe am Kapitelende.
- Hurdles: Issue #1485, „Falsche Antwort“ je Kapitel; gemeinsame Regeln, Nachtrag 5.
- Content: Selbst geschrieben nach Issue, Lernlandkarte und KMK-Bildungsstandards; kein Material des Creators.
- Amount: 7 Kapitel, 9 Bausteine (Issue #1485).
- Languages: Nur Deutsch (gemeinsame Regeln, 2).
- Look and feel: fixed by the archetype
- Terms: Schreibfahrplan, Station, Checkliste, Schreibplan, Adressat, Ziel (Issue #1485, K-01, K-02).
- Finding the app: Offen bis Eintrag; den Katalogeintrag macht der Orchestrator.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja, der Plan E10 gilt. Sortieren mit mindestens einem erklärten Grenzfall je Runde; Ordnen mit Test für jede zulässige Vertauschung; beide Komponenten nach dem Bau mit Commit melden.

### Content method

**Seiten** (7 Kapitel, 14 Seiten + 1 Wiederholung). Jede Seite: Einstiegsaufgabe, Prinzip mit Beispiel, Gegenbeispiel und typischem Fehler, „Merke“, mindestens vier Übungen von leicht nach schwer, davon eine feste Pflichtübung der Runtime. Die letzte Seite jedes Kapitels endet mit `open-task` (Checkliste + Musterlösung).

| Kap. / Seite | Einstieg | Wechsel der Tätigkeit | Ertrag und Anlass |
|---|---|---|---|
| ziel/wer-liest | Zwei Nachrichten zum selben Hamster: Welche ging an die Eltern? | wählen, sortieren, zuordnen | zwei Fragen „Wer liest? Was soll er wissen oder tun?“; Ferienplatz für den Klassenhamster |
| ziel/passend-schreiben | Ein Satz an Freundin, Schulleiter, jüngeres Kind | vergleichen, streichen, selbst schreiben | eigene Bitte; Checkliste Frage 1 |
| plan/sammeln | ungeordneter Cluster zum Waldausflug | Ästen zuordnen, Fremdes streichen | Mindmap |
| plan/schreibplan | ein Text ohne Plan springt | ordnen, Anfang/Mitte/Schluss, selbst planen | eigener Schreibplan; Frage 2 |
| rechner/gliedern | Rezept „Bananenbrot für Riesen“ als Block | im Schreibfeld gliedern, wählen | „Neuer Gedanke, neuer Absatz“ |
| rechner/formatieren | überladener Text | aufräumen, zuordnen, Auftrag fürs echte Programm | Frage 3 |
| ueberarbeiten/checkliste | Einladung an die Großeltern mit „Leute“ | Frage für Frage prüfen, bessere Fassung wählen | Fragen 1–4 als Werkzeug |
| ueberarbeiten/von-anderen | Was hilft mehr: „Ist gut“ oder eine Textlupe? | zuordnen, ordnen, selbst Rückmeldung schreiben | Schreibkonferenz |
| beschreiben/gegenstand | Fundbüro: Welche Tasche ist gemeint? | ordnen, sachlich/wertend sortieren, zur Zeichnung | Fundmeldung |
| beschreiben/person | gezeichnete Figur im Regenmantel | Sätze zur Zeichnung prüfen, ordnen, schreiben | Frage 5 |
| anleiten/weg | Weg zur Geburtstagsfeier | Karte verfolgen, Sätze ordnen, falschen Satz finden, schreiben | Wegbeschreibung für einen Gast |
| anleiten/vorgang | Rezept mit fehlendem Schritt | trennen, ordnen, Form prüfen, schreiben | Frage 6 |
| berichten/das-brauchst-du (`recap`) | — | zwei Sätze auf dem Zeitstrahl | Präsens/Präteritum aus E03 |
| berichten/w-fragen | Kürbis rollt über den Schulhof | W-Fragen zuordnen, Zeitfolge auf dem Strahl | Berichtsgerüst |
| berichten/sachlich | Erlebnisfassung und Bericht nebeneinander | sachlich/erzählend, Präteritum, mit 7 Fragen prüfen, schreiben | Bericht für die Schülerzeitung; Frage 7 |

**Muster:** *Sortieren* (Karten in Fächer; Ziel, Ast, Teil des Plans, sachlich/wertend/vage, Material/Schritt, W-Frage). *Ordnen* (Sätze in die einzig richtige Folge; nur wo Signalwörter oder Ablauf die Folge festlegen, sonst gelten alle zulässigen Folgen). *Prüfen mit Checkliste* (Mustertext mit 1–3 Mängeln; Urteil und Stelle). *Wählen* (`single-choice`, `generated` mit ≥4 Antworten; Position gemischt, per Test geprüft). *Selbst schreiben* (`open-task`).

**Komponenten** (je `<Name>.vue/.ts/.test.ts`; Texte für Kinder und Daten in `src/data/*.yaml`):

- Kopien: `Schreibfahrplan`, `SchreibfahrplanAnzeige` (K-01): Station sehen und Schritte zuordnen. `Checkliste`, `ChecklisteAnzeige` (K-02): Kern mit Mustertext und Mängelkatalog. `Zeitstrahl` + Satzbaukasten (K-12/K-15), neu Modus `bericht` (3–5 Sätze eines Berichts nach Zeitangaben vor dem Jetzt ordnen).
- `Sortieren`: Aufgabe = Thema und gemischte Karten; prüft das Fach je Karte; `reason` nennt die erste falsche Karte und die Frage des Fachs.
- `Ordnen`: Aufgabe = gemischte Sätze (generiert aus Vorrat, ohne Vorauswahl); prüft die Folge (Gruppen, die tauschen dürfen, stehen in den Daten); `reason` nennt das Signalwort.
- `Zeichnung` (nur Anzeige) und `Bildsaetze` (Übung): gezeichnete Figur oder Gegenstand aus Merkmalen (SVG); Sätze als „genau“, „vage“, „wertet“, „stimmt nicht“ einordnen; der Generator kennt jedes Merkmal.
- `Wegkarte`: Raster-Stadtplan, Start, Ziel, kürzester Weg, Sätze dazu (einer falsch); Antwort: falschen Satz markieren bzw. Sätze ordnen; `reason` zeigt, wohin der Satz führt. Kein Zeichnen eigener Wege.
- `Schreibfeld`: Text ohne Absätze; das Kind setzt Absatzgrenzen, wählt eine Überschrift und räumt Überformatierung auf (fett/kursiv), mit Rückgängig. Geprüft: Absatzgrenzen, Überschrift, verbliebene Hervorhebung. Nichts gespeichert, kein bestimmtes Programm. Grenze 5 kB gzip.

**Was die App nicht kann:** eigene Texte bewerten (Selbstkontrolle mit Checkliste), ein echtes Textprogramm ersetzen.

**Fremde Voraussetzung:** nur `tempus-praesens-praeteritum` (Wiederholungsseite). **Neues Kapitel:** Ordner mit `chapter.yaml`, Daten in `src/data/`, Frage in `checkfragen.yaml`.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite ziel/wer-liest: app.yaml, Kapitel 1, Komponenten Sortieren und SchreibfahrplanAnzeige; zeigt Erklärung, generierte Wahl, Sortieren, feste Frage.
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: Ja, die anderen Seiten folgen diesem Muster. Vorgabe: falsche Optionen gleich lang und gleich vollständig, nur Ziel und Adressat entscheiden. Weiter mit Kapitel 1 und 2.
- [x] Kapitel 1 und 2: ziel/passend-schreiben, plan/sammeln, plan/schreibplan; Komponente Ordnen; Kopie Schreibfahrplan.
- [x] Kapitel 3: rechner/gliedern, rechner/formatieren mit Schreibfeld.
- [x] Kapitel 4: Kopie Checkliste mit Mustertext und Mängelkatalog; ueberarbeiten/checkliste, ueberarbeiten/von-anderen.
- [x] Kapitel 5: Zeichnung und Bildsaetze; beschreiben/gegenstand, beschreiben/person.
- [x] Kapitel 6: Wegkarte; anleiten/weg, anleiten/vorgang.
- [x] Kapitel 7: Kopie Zeitstrahl mit Modus bericht; berichten/das-brauchst-du, berichten/w-fragen, berichten/sachlich.
- [x] Zwei Prüfer (Kind, fachlich), dann Korrekturen, dann Fable-Prüfer nach Nachtrag 4, Korrekturen, die zwei Prüfer über geänderte Seiten.
<!-- tasks: pages (7 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
