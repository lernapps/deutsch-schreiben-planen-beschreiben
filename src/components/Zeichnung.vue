<script setup lang="ts">
// Eine gezeichnete Tasche oder Figur aus Merkmalen (E10). Jedes Merkmal ist sichtbar; die Beschreibung für
// Bildschirmleser nennt dieselben Merkmale in Worten.
const props = defineProps<{
  art: "tasche" | "person";
  /** Merkmal und Wert, z. B. farbe: rot. */
  merkmale: { merkmal: string; wert: string }[];
  /** Die Beschreibung für Bildschirmleser. */
  beschreibung: string;
}>();

const farben: Record<string, string> = {
  rot: "#d9362c",
  blau: "#2563c4",
  gruen: "#2b8a3e",
  gelb: "#f2c200",
  schwarz: "#222222",
  braun: "#7a4a21",
  grau: "#8a8f98",
  blond: "#e8c96a",
  orange: "#d9661c",
};

const wert = (m: string) => props.merkmale.find((x) => x.merkmal === m)?.wert ?? "";
const farbe = (m: string) => farben[wert(m)] ?? "#888888";
</script>

<template>
  <svg class="zeichnung" viewBox="0 0 160 220" role="img" :aria-label="beschreibung">
    <rect x="1" y="1" width="158" height="218" rx="6" fill="#ffffff" stroke="#999999" />
    <g v-if="art === 'tasche'" stroke="#222222" stroke-width="3">
      <path d="M55 62 Q55 25 80 25 Q105 25 105 62" fill="none" stroke-width="7" />
      <rect x="30" y="55" width="100" height="125" rx="24" :fill="farbe('farbe')" />
      <template v-if="wert('taschen') === 'eins'">
        <rect x="55" y="125" width="50" height="40" rx="6" fill="#ffffff" />
      </template>
      <template v-else-if="wert('taschen') === 'zwei'">
        <rect x="40" y="125" width="35" height="40" rx="6" fill="#ffffff" />
        <rect x="85" y="125" width="35" height="40" rx="6" fill="#ffffff" />
      </template>
      <template v-else>
        <rect x="38" y="130" width="25" height="35" rx="5" fill="#ffffff" />
        <rect x="68" y="130" width="25" height="35" rx="5" fill="#ffffff" />
        <rect x="98" y="130" width="25" height="35" rx="5" fill="#ffffff" />
      </template>
      <line x1="130" y1="80" x2="145" y2="105" />
      <path
        v-if="wert('anhaenger') === 'stern'"
        d="M145 102 L149 113 L160 113 L151 120 L155 131 L145 124 L135 131 L139 120 L130 113 L141 113 Z"
        fill="#ffffff"
      />
      <circle v-else-if="wert('anhaenger') === 'ball'" cx="145" cy="116" r="12" fill="#ffffff" />
      <path v-else d="M145 130 C125 116 130 100 145 110 C160 100 165 116 145 130 Z" fill="#ffffff" />
    </g>
    <g v-else stroke="#222222" stroke-width="2.5">
      <rect x="58" y="140" width="18" height="62" :fill="farbe('hose')" />
      <rect x="84" y="140" width="18" height="62" :fill="farbe('hose')" />
      <path d="M50 85 L110 85 L122 145 L38 145 Z" :fill="farbe('jacke')" />
      <line x1="80" y1="88" x2="80" y2="145" />
      <line x1="56" y1="92" x2="34" y2="128" stroke-width="7" />
      <line x1="104" y1="92" x2="130" y2="128" stroke-width="7" />
      <circle cx="80" cy="55" r="27" fill="#f3d3b5" />
      <path d="M50 72 Q44 22 80 24 Q116 22 110 72 L101 68 Q104 40 80 40 Q56 40 59 68 Z" :fill="farbe('haare')" />
      <circle cx="70" cy="56" r="2.5" fill="#222222" />
      <circle cx="90" cy="56" r="2.5" fill="#222222" />
      <path d="M70 70 Q80 77 90 70" fill="none" />
      <template v-if="wert('brille') === 'mit'">
        <circle cx="70" cy="56" r="8" fill="none" />
        <circle cx="90" cy="56" r="8" fill="none" />
        <line x1="78" y1="56" x2="82" y2="56" />
      </template>
      <path v-if="wert('kopf') === 'muetze'" d="M53 40 Q55 10 80 10 Q105 10 107 40 Z" fill="#8a8f98" />
      <g v-else-if="wert('kopf') === 'hut'" fill="#7a4a21">
        <rect x="46" y="34" width="68" height="7" />
        <rect x="62" y="12" width="36" height="24" />
      </g>
      <g v-if="wert('hand') === 'schirm'">
        <line x1="130" y1="60" x2="130" y2="130" />
        <path d="M102 62 Q130 30 158 62 Z" fill="#2563c4" />
      </g>
      <g v-else-if="wert('hand') === 'buch'">
        <rect x="122" y="122" width="30" height="38" fill="#2b8a3e" />
        <line x1="128" y1="122" x2="128" y2="160" />
      </g>
      <circle v-else cx="130" cy="150" r="14" fill="#d9661c" />
    </g>
  </svg>
</template>

<style scoped>
.zeichnung {
  display: block;
  width: 100%;
  max-width: 12rem;
  height: auto;
}
</style>
