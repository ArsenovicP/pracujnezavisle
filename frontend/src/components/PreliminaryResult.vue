<template>
  <div class="space-y-6">

    <!-- Risk badge -->
    <div
      class="rounded-2xl p-8 text-center"
      :class="config.bg"
    >
      <!-- Risk level pill -->
      <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
        :class="config.pill">
        <span class="w-2 h-2 rounded-full" :class="config.dot"></span>
        {{ config.riskLabel }}
      </div>

      <!-- Score display -->
      <div class="mb-2">
        <span class="text-5xl font-extrabold" :class="config.scoreColor">{{ props.score.score }}</span>
        <span class="text-xl font-medium ml-1" :class="config.scoreColor">/30</span>
      </div>
      <p class="text-xs font-medium uppercase tracking-wider mb-4" :class="config.subtitleColor">bodov z možných 30</p>

      <h2 class="text-xl font-bold mb-2" :class="config.titleColor">{{ config.title }}</h2>
      <p class="text-sm leading-relaxed max-w-md mx-auto" :class="config.bodyColor">{{ config.subtitle }}</p>
    </div>

    <!-- Triggered factors -->
    <div v-if="props.score.triggeredFactors.length > 0" class="space-y-2">
      <p class="text-xs font-bold uppercase tracking-wider text-slate-500 px-1 mb-3">Identifikované rizikové oblasti</p>
      <div
        v-for="f in props.score.triggeredFactors"
        :key="f.q"
        class="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border"
        :class="f.level === 'HIGH' ? 'border-l-4 border-red-400 border-t-slate-200 border-r-slate-200 border-b-slate-200' : 'border-l-4 border-amber-400 border-t-slate-200 border-r-slate-200 border-b-slate-200'"
      >
        <span class="w-2.5 h-2.5 rounded-full shrink-0" :class="f.level === 'HIGH' ? 'bg-red-500' : 'bg-amber-500'" />
        <span class="text-sm text-slate-700 font-medium">{{ f.label }}</span>
        <span class="ml-auto text-xs font-bold px-2 py-0.5 rounded-md"
          :class="f.level === 'HIGH' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'">
          {{ f.level === 'HIGH' ? 'Vysoké' : 'Stredné' }}
        </span>
      </div>
    </div>

    <!-- NIZKE warning -->
    <div v-if="isNizke" class="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800 leading-relaxed">
      <strong class="font-semibold">Toto neznamená, že ste automaticky v bezpečí.</strong>
      Inšpektori sa pozerajú na vašu skutočnú zmluvu a reálne fungovanie vzťahu — nie len na dotazník.
    </div>

    <!-- CTAs -->
    <div class="space-y-3 pt-2">
      <button
        @click="$emit('continue')"
        class="w-full font-semibold text-base py-4 rounded-xl transition-colors shadow-sm"
        :class="config.ctaClass"
      >
        {{ config.cta }}
      </button>

      <div v-if="isNizke" class="text-center">
        <button
          @click="$emit('skip')"
          class="text-slate-400 hover:text-slate-600 text-sm transition-colors underline underline-offset-2"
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
  const factors = props.score.triggeredFactors.length;

  if (r === 'VYSOKE') return {
    bg: 'bg-red-50 border-2 border-red-200',
    pill: 'bg-red-600 text-white',
    dot: 'bg-red-300',
    scoreColor: 'text-red-700',
    subtitleColor: 'text-red-400',
    titleColor: 'text-red-900',
    bodyColor: 'text-red-700',
    riskLabel: 'Vysoké riziko',
    title: `Identifikovali sme ${factors} závažných rizikových faktorov`,
    subtitle: 'Vaše odpovede naznačujú výraznú mieru závislej práce. Bez podrobnejšej znalosti vašej situácie nie je možné navrhnúť konkrétne riešenia.',
    cta: 'Opísať situáciu a získať riešenie →',
    ctaClass: 'bg-red-600 hover:bg-red-700 text-white',
  };

  if (r === 'STREDNE') return {
    bg: 'bg-amber-50 border-2 border-amber-200',
    pill: 'bg-amber-500 text-white',
    dot: 'bg-amber-200',
    scoreColor: 'text-amber-700',
    subtitleColor: 'text-amber-400',
    titleColor: 'text-amber-900',
    bodyColor: 'text-amber-700',
    riskLabel: 'Stredné riziko',
    title: `Identifikovali sme ${factors} rizikových faktorov`,
    subtitle: 'Váš prípad je na hranici — detaily rozhodnú. Opíšte každý faktor podrobnejšie pre presnejšiu analýzu.',
    cta: 'Pokračovať na podrobnú analýzu →',
    ctaClass: 'bg-amber-500 hover:bg-amber-600 text-white',
  };

  return {
    bg: 'bg-emerald-50 border-2 border-emerald-200',
    pill: 'bg-emerald-600 text-white',
    dot: 'bg-emerald-200',
    scoreColor: 'text-emerald-700',
    subtitleColor: 'text-emerald-400',
    titleColor: 'text-emerald-900',
    bodyColor: 'text-emerald-700',
    riskLabel: 'Nízke riziko',
    title: 'Vaše odpovede nevykazujú výrazné znaky závislej práce',
    subtitle: 'Predbežné hodnotenie je priaznivé. Pre hlbšiu analýzu a odporúčania ako si tento stav udržať môžete pokračovať.',
    cta: 'Chcem hlbšiu analýzu →',
    ctaClass: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  };
});
</script>
