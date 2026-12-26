---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 2 }
---

# Increment: ueberarbeitung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-26. Explore, Plan, Code, Commit.*

## Goal

Jede Seite sagt, wozu sie da ist und wie ihre Teile zusammenhängen, und jede offene Aufgabe lässt sich mit der Checkliste am Inhalt prüfen (Nachtrag 7, lernapps/apps#1485).

## Key decisions

- Branch `ueberarbeitung` statt `increment/02-…`, PR nach `main`, Merge macht der Orchestrator (Vorgabe Auftrag).
- Checkpoints beantwortet der Orchestrator; nach seinem Ja zum Plan kein weiterer Zwischenstopp (Vorgabe Auftrag).
- Kapitel, Seiten, Bausteine, Komponenten und Fragen-IDs bleiben; neu sind Aufbau, Erklärungen und offene Aufgaben (Vorgabe Auftrag).
- `scope` bleibt wie in der ersten Version: Zuschnitt unverändert.

## Notes

Keine neuen Bausteine und keine neuen Sachfakten: Die geprüften Inhalte, Quellen und Daten bleiben. Neue Lagen und Texte sind ausgedacht.

**Gelesen:** Nachtrag 7, Vorbildkapitel `wandel` (deutsch-sprache-und-wirkung, `work`), alle 16 Seiten, Inhaltsleitfaden, erster Plan.

**Bestand:** 14 Inhaltsseiten haben dieselben Lücken (kein Anschluss und Wozu; Text, Tabelle/Beispiel und „Merke“ doppelt; Checklisten nennen Form statt Inhalt). `berichten/das-brauchst-du` braucht nur den Anschluss.

**Vorgehen je Seite:** (1) erster Absatz: Anschluss an die vorige Seite und Wozu an einer Lage; (2) Einstieg mit Fund (vorhandene Einstiegsfrage); (3) eine Erklärung im Fließtext, die den Fund erklärt, höchstens ein Merksatz; Tabelle, Beispiel- und Merke-Kasten entfallen, Definitionskarte nur für ein neues Fachwort; (4) Etiketten-Zuordnungen ohne Begründung werden Begründungsfragen; (5) neue offene Aufgabe: Lage, Adressat, Material auf der Seite, 3 bis 4 inhaltliche Punkte, Musterlösung genau dazu.

**Offene Aufgaben (Material → Transfer):**

| Seite | Lage und Material | Verlangt mehr als davor |
|---|---|---|
| wer-liest | Notizen: Platten, Gruppe fährt 15:10, Frau Kaya wartet | entscheiden, was Frau Kaya zum Handeln braucht |
| passend | Chatnachricht an einen Freund (Hof für ein Rennen) | für die Schulleiterin umschreiben: weglassen, ergänzen, Ton |
| sammeln | Ideenliste zum Flohmarkt, Leser Nachbarn | selbst Oberbegriffe finden, passend-aber-unnötig streichen |
| schreibplan | fehlerhafter Plan und Merkzettel zum Wandertag | Fehler finden, Reihenfolge aus dem Text erschließen |
| gliedern | Textblock zum Aquarium mit verrutschtem Satz | gliedern, verschieben, Überschrift |
| formatieren | überladener Aushang mit geändertem Eingang | Grenzfall: was wird gesucht |
| checkliste | Katzenzettel und Merkzettel | mit Frage 1 und 4 prüfen und neu schreiben |
| von-anderen | Mias Zoobericht und Bens unbrauchbare Rückmeldung | Textlupe an echten Stellen, Vorschlag bewerten |
| gegenstand | Zeichnung, dazu zwei ähnliche Taschen im Fundbüro | nur unterscheidende Merkmale reichen nicht, alle prüfen |
| person | Zeichnung, Bens wertende Beschreibung, zwei ähnliche Kinder | ersetzen und unterscheiden |
| weg | eigener SVG-Stadtplan, Weg führt auch „nach unten“ | links und rechts aus der Laufrichtung |
| vorgang | Bens lückenhafte Anleitung zur Blumenzwiebel | Lücken, Formwechsel, Fremdes |
| w-fragen | drei Zeugenaussagen zum Ball in der Regenrinne | zusammenführen, ordnen, Grund erschließen |
| sachlich | Bens aufgeregte Erzählung vom Vorlesewettbewerb | in einen Bericht umschreiben |

**Ungeprüft:** wie in der ersten Version (Amtliches Regelwerk nur, soweit die Seiten es schon nutzen).

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: keine neue Art von Inhalt: Muster und Komponenten aus dem Inhaltsleitfaden) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator: Ja zu Recherche und Plan. Weiter bis Fertig ohne Zwischenstopp.

### Answers

- Umfang (Auftrag): „Überarbeite ‚Schreiben planen, beschreiben, berichten‘ (…) nach Nachtrag 7 der gemeinsamen Regeln.“
- Hürden (Nachtrag 7): „Ich verstehe den Aufbau vieler Kapitel nicht, es wird wenig hergeleitet, warum man etwas lernt. Dafür werden viele Boxen aneinandergereiht“; offene Aufgaben „zu unkonkret“.
- Aussehen und Begriffe: keine Änderung verlangt; die bisherigen bleiben.

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: keine neue Komponente; der Stadtplan ist ein eigenes Bild) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja zu Recherche und Plan. Die Lagen sind konkret und verlangen Transfer. Stadtplan barrierefrei. Weiter bis Fertig ohne Zwischenstopp.

### Content method

Muster, Komponenten und Daten wie im Inhaltsleitfaden. Neu ist nur ein eigenes Bild `src/images/stadtplan.svg` (anleiten/weg) mit vollständigem Alternativtext: Das Kind liest den Plan und beschreibt den Weg aus der Sicht der Person, die geht. Schreibfahrplan-Anzeige und Checkliste bleiben als roter Faden, mit je einem Satz, wozu sie da stehen. Fremde Voraussetzung: nur Präsens/Präteritum (Wiederholungsseite).
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] (skipped: Branch ueberarbeitung besteht schon (Vorgabe Auftrag)) `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite ziel/wer-liest und ziel/passend-schreiben (schreibziel-und-adressat) nach Nachtrag 7; kein Sub-Agent
- [x] plan/sammeln, plan/schreibplan (schreibplan) nach Nachtrag 7; kein Sub-Agent
- [x] rechner/gliedern, rechner/formatieren (textverarbeitung) nach Nachtrag 7; kein Sub-Agent
- [x] ueberarbeiten/checkliste, ueberarbeiten/von-anderen (texte-ueberarbeiten) nach Nachtrag 7; kein Sub-Agent
- [x] beschreiben/gegenstand (gegenstand-beschreiben) nach Nachtrag 7; kein Sub-Agent
- [x] beschreiben/person (personenbeschreibung) nach Nachtrag 7; kein Sub-Agent
- [x] anleiten/weg mit eigenem Stadtplan (wegbeschreibung) nach Nachtrag 7; kein Sub-Agent
- [x] anleiten/vorgang (vorgangsbeschreibung) nach Nachtrag 7; kein Sub-Agent
- [x] berichten/das-brauchst-du, w-fragen, sachlich (bericht) nach Nachtrag 7; kein Sub-Agent
<!-- tasks: slices (9 added): one per competency, as written in Plan -->
- [x] (skipped: übernimmt der Fable-Prüfer nach dem Bau (Vorgabe Auftrag, Schritt 6)) A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] (skipped: übernimmt der Fable-Prüfer über alle geänderten Seiten (Vorgabe Auftrag, Schritt 6)) Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] (skipped: übernimmt der Fable-Prüfer, Fachlichkeit (Vorgabe Auftrag, Schritt 6)) A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Orchestrator, vorab zum Plan: Weiter bis „Fertig“ ohne Zwischenstopp.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Orchestrator: Gelesen und gemergt (PR #3). Leg noch Checkpoint und Rückschau als kleinen PR an.
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Katalogeintrag unverändert; Einträge macht der Orchestrator) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: Plan geht als eigener PR nach main statt direktem Push (Vorgabe: nie auf main pushen)) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: kein Katalog-PR: Eintrag unverändert) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [x] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
      Creator: Orchestrator: Leg noch Checkpoint und Rückschau als kleinen PR an, dann bist du fertig.
- [x] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit; Recherche und Plan bestätigt, veröffentlicht (PR #3 vom Orchestrator gemergt, Lauf `Pages` grün, Seite geprüft).

### Creator turns after the plan

0. Nach dem Plan kam keine Nachricht des Creators.

### Where I had to guess

- Branch: gemeinsame Regeln sagen `work`, der Auftrag `ueberarbeitung`; der Auftrag gilt.
- Lerner- und Fachprüfung: statt eigener Läufe der Fable-Prüfer (Auftrag, Schritt 6).
- Offen gelassen: `formatieren-verschieben` bleibt auf der Formatieren-Seite (Titel „bearbeiten“); zwei Hinweise `explainer-text-load`; Auswahlfeld „KI-Tutor“ ragt bei 360 px über (Vorlage, gemeldet).
