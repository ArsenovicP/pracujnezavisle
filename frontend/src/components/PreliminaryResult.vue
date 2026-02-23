<template>
  <div class="space-y-8">
    <!-- Risk badge -->
    <div class="rounded-2xl p-8" :class="config.bg">
      <div class="text-5xl mb-4">{{ config.emoji }}</div>
      <h1 class="text-2xl font-bold mb-2" :class="config.titleColor">{{ config.title }}</h1>
      <p class="text-lg mb-6" :class="config.textColor">{{ config.subtitle }}</p>

      <!-- Triggered factors -->
      <div v-if="props.score.triggeredFactors.length > 0" class="space-y-2 mb-6">
        <p class="font-medium text-sm" :class="config.textColor">Identifikované rizikové oblasti:</p>
        <div v-for="f in props.score.triggeredFactors" :key="f.q" class="flex items-center gap-2">
          <span class="text-sm" :class="f.level === 'HIGH' ? 'text-red-600' : 'text-amber-600'">
            {{ f.level === 'HIGH' ? '🔴' : '🟡' }}
          </span>
          <span class="text-sm" :class="config.textColor">{{ f.label }}</span>
        </div>
      </div>

      <!-- Body copy -->
      <p class="text-sm leading-relaxed" :class="config.bodyColor">{{ config.body }}</p>
    </div>

    <!-- CTA section -->
    <div class="space-y-4">
      <!-- NIZKE: show disclaimer prominently -->
      <div v-if="isNizke" class="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
        <strong>Toto neznamená, že ste automaticky v bezpečí.</strong>
        Inšpektori sa pozerajú na vašu skutočnú zmluvu a reálne fungovanie vzťahu — nie len na dotazník.
        Pre väčší pokoj mysle odporúčame hlbšiu analýzu.
      </div>

      <!-- Main CTA -->
      <button
        @click="$emit('continue')"
        class="w-full font-semibold text-lg py-4 rounded-xl transition-colors"
        :class="config.ctaClass"
      >
        {{ config.cta }}
      </button>

      <!-- NIZKE: skip option -->
      <div v-if="isNizke" class="text-center">
        <button
          @click="$emit('skip')"
          class="text-gray-400 hover:text-gray-600 text-sm underline"
        >
          Preskočiť detaily a pokračovať priamo na výber hodnotenia
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { ScoreResult } from '@/stores/assessment';

const props = defineProps<{ score: ScoreResult }>();
defineEmits<{ continue: []; skip: [] }>();

const isNizke = computed(() => props.score.riskLevel === 'NIZKE');

const config = computed(() => {
  const r = props.score.riskLevel;
  const high = props.score.highCount;
  const factors = props.score.triggeredFactors.length;

  if (r === 'VYSOKE') return {
    emoji: '🔴',
    bg: 'bg-red-50 border-2 border-red-200',
    titleColor: 'text-red-900',
    textColor: 'text-red-800',
    bodyColor: 'text-red-700',
    title: `Identifikovali sme ${factors} závažných rizikových faktorov`,
    subtitle: `Vaše odpovede naznačujú výraznú mieru závislej práce.`,
    body: 'Bez podrobnejšej znalosti vašej situácie nie je možné navrhnúť konkrétne riešenia. Popis každého faktora je nevyhnutný krok pred prípravou vášho akčného plánu.',
    cta: 'Opísať situáciu a získať riešenie →',
    ctaClass: 'bg-red-600 hover:bg-red-700 text-white',
  };

  if (r === 'STREDNE') return {
    emoji: '🟡',
    bg: 'bg-amber-50 border-2 border-amber-200',
    titleColor: 'text-amber-900',
    textColor: 'text-amber-800',
    bodyColor: 'text-amber-700',
    title: `Identifikovali sme ${factors} rizikových faktorov`,
    subtitle: 'Váš prípad je na hranici — detaily rozhodnú.',
    body: 'Opíšte každý faktor podrobnejšie. Presnosť vašich odpovedí rozhodne, či potrebujete okamžité opatrenia, alebo postačí niekoľko menších zmien.',
    cta: 'Pokračovať na podrobnú analýzu →',
    ctaClass: 'bg-amber-500 hover:bg-amber-600 text-white',
  };

  return {
    emoji: '🟢',
    bg: 'bg-green-50 border-2 border-green-200',
    titleColor: 'text-green-900',
    textColor: 'text-green-800',
    bodyColor: 'text-green-700',
    title: 'Vaše odpovede nevykazujú výrazné znaky závislej práce',
    subtitle: 'Predbežné hodnotenie je priaznivé.',
    body: 'Pre hlbšiu analýzu vašej konkrétnej situácie a odporúčania ako si tento stav udržať môžete pokračovať.',
    cta: 'Chcem hlbšiu analýzu →',
    ctaClass: 'bg-green-600 hover:bg-green-700 text-white',
  };
});
</script>
