<script setup lang="ts">
// Ein kleines Schreibfeld (E10): Absätze, Überschrift, fett, kursiv, rückgängig. Kopieren und Einfügen kann der Browser.
// Nichts wird gespeichert.
import { computed, ref, useId, watch } from "vue";
import { anfang, blattVon, generate, type Answer } from "./Schreibfeld.ts";

const props = defineProps<{
  blaetter: {
    /** @verbatim */
    id: string;
    auftrag: string;
    saetze: { text: string; grenze?: string }[];
    ueberschriften?: { text: string; richtig?: boolean; hinweis?: string }[];
    woerter?: { satz: number; wort: string; start: string; ziel: string; hinweis: string }[];
  }[];
  /** @verbatim */
  auswahl?: string;
  texte: {
    ueberschrift: string;
    absatz: string;
    keinAbsatz: string;
    fett: string;
    kursiv: string;
    normal: string;
    werkzeug: string;
    rueckgaengig: string;
    zuViel: string;
    zuWenig: string;
    stil: string;
    unbeantwortet: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const name = useId();
const task = computed(() => generate(props.seed, props));
const blatt = computed(() => blattVon(props, task.value.blatt));
const gliedern = computed(() => (blatt.value?.ueberschriften?.length ?? 0) > 0);
const stand = ref<Answer>(anfang(task.value));
const verlauf = ref<Answer[]>([]);
const werkzeug = ref<"fett" | "kursiv" | "normal">("fett");

watch(
  () => props.seed,
  () => {
    stand.value = anfang(task.value);
    verlauf.value = [];
    emit("answer", undefined);
  },
);

function melde(): void {
  const fertig = gliedern.value ? stand.value.ueberschrift >= 0 : verlauf.value.length > 0;
  emit("answer", fertig ? stand.value : undefined);
}

function setze(neu: Answer): void {
  verlauf.value = [...verlauf.value, stand.value];
  stand.value = neu;
  melde();
}

function zurueck(): void {
  const vorher = verlauf.value.at(-1);
  if (!vorher) return;
  verlauf.value = verlauf.value.slice(0, -1);
  stand.value = vorher;
  melde();
}

function absatz(i: number): void {
  const a = stand.value.absaetze;
  const neu = a.includes(i) ? a.filter((x) => x !== i) : [...a, i].sort((x, y) => x - y);
  setze({ ...stand.value, absaetze: neu });
}

function stil(i: number): void {
  const k = String(i);
  const neu = stand.value.stile[k] === werkzeug.value ? "normal" : werkzeug.value;
  if (neu === stand.value.stile[k]) return;
  setze({ ...stand.value, stile: { ...stand.value.stile, [k]: neu } });
}

interface Teil {
  text: string;
  wort?: number;
}
function teile(i: number): Teil[] {
  let rest: Teil[] = [{ text: blatt.value?.saetze[i]?.text ?? "" }];
  (blatt.value?.woerter ?? []).forEach((w, n) => {
    if (w.satz !== i) return;
    rest = rest.flatMap((t) => {
      const at = t.wort === undefined ? t.text.indexOf(w.wort) : -1;
      if (at < 0) return [t];
      return [{ text: t.text.slice(0, at) }, { text: w.wort, wort: n }, { text: t.text.slice(at + w.wort.length) }];
    });
  });
  return rest;
}

const absaetze = computed(() => {
  const gruppen: number[][] = [];
  (blatt.value?.saetze ?? []).forEach((_, i) => {
    if (i === 0 || stand.value.absaetze.includes(i)) gruppen.push([i]);
    else gruppen.at(-1)?.push(i);
  });
  return gruppen;
});
</script>

<template>
  <div class="schreibfeld">
    <p class="sf-auftrag">{{ blatt?.auftrag }}</p>
    <fieldset v-if="gliedern" class="sf-wahl">
      <legend>{{ texte.ueberschrift }}</legend>
      <label v-for="i in task.wahl" :key="i">
        <input
          type="radio"
          :name="name"
          :checked="stand.ueberschrift === i"
          @change="setze({ ...stand, ueberschrift: i })"
        />
        {{ blatt?.ueberschriften?.[i]?.text }}
      </label>
    </fieldset>
    <fieldset v-else class="sf-wahl sf-werkzeug">
      <legend>{{ texte.werkzeug }}</legend>
      <label
        ><input v-model="werkzeug" type="radio" value="fett" :name="name" /> <strong>{{ texte.fett }}</strong></label
      >
      <label
        ><input v-model="werkzeug" type="radio" value="kursiv" :name="name" /> <em>{{ texte.kursiv }}</em></label
      >
      <label><input v-model="werkzeug" type="radio" value="normal" :name="name" /> {{ texte.normal }}</label>
    </fieldset>
    <button type="button" class="sf-knopf" :disabled="verlauf.length === 0" @click="zurueck">
      ↶ {{ texte.rueckgaengig }}
    </button>
    <div class="sf-blatt">
      <p v-if="gliedern && stand.ueberschrift >= 0" class="sf-titel">
        {{ blatt?.ueberschriften?.[stand.ueberschrift]?.text }}
      </p>
      <p v-for="g in absaetze" :key="g[0]">
        <template v-for="i in g" :key="i">
          <button
            v-if="gliedern && i > 0"
            type="button"
            class="sf-marke"
            :aria-pressed="stand.absaetze.includes(i)"
            :aria-label="`${stand.absaetze.includes(i) ? texte.keinAbsatz : texte.absatz}: ${blatt?.saetze[i]?.text}`"
            @click="absatz(i)"
          >
            ¶</button
          ><template v-for="(t, n) in teile(i)" :key="n"
            ><button
              v-if="t.wort !== undefined"
              type="button"
              class="sf-wort"
              :class="{ 'sf-fett': stand.stile[t.wort] === 'fett', 'sf-kursiv': stand.stile[t.wort] === 'kursiv' }"
              @click="stil(t.wort)"
            >
              {{ t.text }}</button
            ><template v-else>{{ t.text }}</template></template
          >{{ " " }}
        </template>
      </p>
    </div>
  </div>
</template>

<style scoped>
.sf-auftrag {
  font-weight: 700;
}
.sf-wahl {
  border: 0;
  padding: 0;
  margin: 0 0 0.5rem;
  min-width: 0;
}
.sf-wahl label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
}
.sf-werkzeug {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
.sf-blatt {
  margin-top: 0.5rem;
  padding: 0 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  line-height: 3;
}
.sf-titel {
  font-weight: 700;
  font-size: 1.15rem;
}
.sf-knopf,
.sf-marke,
.sf-wort {
  font: inherit;
  color: var(--page-text);
  background: var(--page-surface);
  border: 2px solid var(--page-border);
  border-radius: 0.3rem;
  cursor: pointer;
}
.sf-knopf {
  min-height: 2.75rem;
  padding: 0 0.75rem;
}
.sf-knopf:disabled {
  opacity: 0.4;
}
.sf-marke {
  min-width: 2.75rem;
  min-height: 2.75rem;
  margin-right: 0.3rem;
}
.sf-marke[aria-pressed="true"] {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}
.sf-wort {
  min-height: 2.75rem;
  padding: 0 0.3rem;
  border-style: dashed;
}
.sf-fett {
  font-weight: 800;
}
.sf-kursiv {
  font-style: italic;
}
</style>
