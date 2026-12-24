<script setup lang="ts">
// Stadtplan mit eingezeichnetem Weg und fünf Sätzen (E10). Ein Satz passt nicht.
import { computed, ref, useId, watch } from "vue";
import { GROESSE, generate, kartenText, type Answer } from "./Wegkarte.ts";

const props = defineProps<{
  orte: {
    /** @verbatim */
    id: string;
    name: string;
    bis: string;
    der: string;
  }[];
  texte: {
    frage: string;
    start: string;
    geh: string;
    links: string;
    rechts: string;
    abbiegen: string;
    ziel: string;
    meldung: string;
    unbeantwortet: string;
    karte: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const name = useId();
const task = computed(() => generate(props.seed, props));
const wahl = ref<number>();

watch(
  () => props.seed,
  () => {
    wahl.value = undefined;
    emit("answer", undefined);
  },
);

function waehle(n: number): void {
  wahl.value = n;
  emit("answer", n);
}

const px = (v: number) => 40 + v * 70;
const reihe = Array.from({ length: GROESSE }, (_, i) => i);
const linie = computed(() => task.value.weg.map((p) => `${px(p.x)},${px(p.y)}`).join(" "));
const ortName = (id: string) => props.orte.find((o) => o.id === id)?.name ?? id;
</script>

<template>
  <div class="wegkarte">
    <p class="wk-frage">{{ texte.frage }}</p>
    <svg class="wk-karte" viewBox="0 0 360 360" role="img" :aria-label="kartenText(task, props)">
      <g class="wk-strasse">
        <line v-for="i in reihe" :key="`h${i}`" :x1="px(0)" :y1="px(i)" :x2="px(GROESSE - 1)" :y2="px(i)" />
        <line v-for="i in reihe" :key="`v${i}`" :x1="px(i)" :y1="px(0)" :x2="px(i)" :y2="px(GROESSE - 1)" />
      </g>
      <polyline :points="linie" class="wk-weg" />
      <circle :cx="px(task.weg[0]!.x)" :cy="px(task.weg[0]!.y)" r="11" class="wk-start" />
      <path :d="`M${px(task.weg[0]!.x) - 6} ${px(task.weg[0]!.y) + 2} l6 -10 l6 10 Z`" class="wk-pfeil" />
      <text :x="px(task.weg[0]!.x)" :y="px(task.weg[0]!.y) + 27" class="wk-name">{{ texte.start }}</text>
      <g v-for="o in task.orte" :key="o.id">
        <rect :x="px(o.x) - 8" :y="px(o.y) - 8" width="16" height="16" class="wk-ort" />
        <text :x="px(o.x)" :y="px(o.y) - 13" class="wk-name">{{ ortName(o.id) }}</text>
      </g>
    </svg>
    <fieldset class="wk-saetze">
      <label v-for="(s, i) in task.saetze" :key="i" class="wk-satz" :class="{ 'wk-gewaehlt': wahl === i + 1 }">
        <input type="radio" :name="name" :checked="wahl === i + 1" @change="waehle(i + 1)" />
        {{ i + 1 }}. {{ s }}
      </label>
    </fieldset>
  </div>
</template>

<style scoped>
.wk-frage {
  font-weight: 700;
}
.wk-karte {
  display: block;
  width: 100%;
  max-width: 24rem;
  height: auto;
}
.wk-strasse {
  stroke: var(--page-border);
  stroke-width: 6;
}
.wk-weg {
  fill: none;
  stroke: var(--page-accent);
  stroke-width: 7;
  stroke-linejoin: round;
}
.wk-start {
  fill: var(--page-accent);
}
.wk-pfeil {
  fill: var(--page-on-accent);
}
.wk-ort {
  fill: var(--page-surface);
  stroke: var(--page-text);
  stroke-width: 3;
}
.wk-name {
  fill: var(--page-text);
  stroke: var(--page-background);
  stroke-width: 4;
  paint-order: stroke;
  font-size: 19px;
  text-anchor: middle;
}
.wk-saetze {
  border: 0;
  padding: 0;
  min-width: 0;
}
.wk-satz {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  margin: 0.4rem 0;
  padding: 0 0.6rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  cursor: pointer;
}
.wk-gewaehlt {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}
.wk-satz:focus-within {
  outline: 3px solid var(--page-text);
  outline-offset: 2px;
}
</style>
