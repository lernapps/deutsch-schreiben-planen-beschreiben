<script setup lang="ts">
// Sätze zur Zeichnung einordnen (E10).
import { computed, ref, useId, watch } from "vue";
import { arten, beschreibung, generate, type Answer, type Art } from "./Bildsaetze.ts";
import Zeichnung from "./Zeichnung.vue";

const props = defineProps<{
  saetze: { art: string; merkmal: string; wert: string; genau: string; vage: string; wertet: string }[];
  motiv: "tasche" | "person";
  namen: { wert: string; name: string }[];
  texte: {
    frage: string;
    genau: string;
    vage: string;
    wertet: string;
    falsch: string;
    meldungGenau: string;
    meldungVage: string;
    meldungWertet: string;
    meldungFalsch: string;
    unbeantwortet: string;
    bildVon: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const name = useId();
const task = computed(() => generate(props.seed, props));
const gelegt = ref<Answer>({});

watch(
  () => props.seed,
  () => {
    gelegt.value = {};
    emit("answer", undefined);
  },
);

function waehle(id: string, art: Art): void {
  gelegt.value = { ...gelegt.value, [id]: art };
  emit("answer", task.value.karten.every((k) => gelegt.value[k.id]) ? { ...gelegt.value } : undefined);
}
</script>

<template>
  <div class="bildsaetze">
    <p class="bs-frage">{{ texte.frage }}</p>
    <Zeichnung :art="motiv" :merkmale="task.merkmale" :beschreibung="beschreibung(task, props)" />
    <fieldset v-for="k in task.karten" :key="k.id" class="bs-karte">
      <legend>{{ k.text }}</legend>
      <div class="bs-arten">
        <label v-for="a in arten" :key="a" class="bs-art" :class="{ 'bs-gewaehlt': gelegt[k.id] === a }">
          <input type="radio" :name="`${name}-${k.id}`" :checked="gelegt[k.id] === a" @change="waehle(k.id, a)" />
          {{ texte[a] }}
        </label>
      </div>
    </fieldset>
  </div>
</template>

<style scoped>
.bs-frage {
  font-weight: 700;
}
.bs-karte {
  margin: 0.75rem 0;
  padding: 0.5rem 0.75rem;
  border: 0;
  border-left: 4px solid var(--page-border);
  min-width: 0;
}
.bs-karte legend {
  padding: 0;
}
.bs-arten {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.4rem;
}
.bs-art {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  padding: 0 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  cursor: pointer;
}
.bs-gewaehlt {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}
.bs-art:focus-within {
  outline: 3px solid var(--page-text);
  outline-offset: 2px;
}
</style>
