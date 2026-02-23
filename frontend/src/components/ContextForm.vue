<template>
  <div class="space-y-8">

    <!-- Header -->
    <div>
      <p class="text-indigo-600 text-xs font-bold uppercase tracking-widest mb-3">Krok 3 z 3</p>
      <h2 class="text-2xl font-bold text-slate-900 mb-2">Opíšte svoju situáciu</h2>
      <p class="text-slate-500 text-sm leading-relaxed">
        Vaše odpovede sú zvýraznené. Ku každej otázke doplňte kontext —
        čím viac detailov, tým presnejšia analýza.
      </p>
      <div class="mt-3 flex items-center gap-2">
        <div class="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
          <div
            class="h-1.5 bg-indigo-600 rounded-full transition-all duration-300"
            :style="{ width: `${(filledCount / total) * 100}%` }"
          />
        </div>
        <span class="text-xs text-slate-400 shrink-0">{{ filledCount }} / {{ total }}</span>
      </div>
    </div>

    <!-- Per-question context fields -->
    <div v-for="q in QUESTIONS" :key="q.q" class="bg-white rounded-2xl ring-1 ring-slate-200 shadow-sm overflow-hidden">
      <!-- Question header -->
      <div class="px-5 pt-5 pb-4 border-b border-slate-100">
        <div class="flex items-start gap-3">
          <span class="w-6 h-6 rounded-lg bg-slate-100 text-slate-500 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
            {{ q.q }}
          </span>
          <p class="font-semibold text-slate-900 text-sm leading-snug">{{ q.title }}</p>
        </div>

        <!-- Their answer badge -->
        <div v-if="getAnswer(q.q)" class="mt-3 ml-9">
          <span
            class="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full"
            :class="getLevelBadgeClass(getAnswer(q.q)!)"
          >
            <span class="w-1.5 h-1.5 rounded-full" :class="getLevelDotClass(getAnswer(q.q)!)"></span>
            {{ getAnswerLabel(q, getAnswer(q.q)!) }}
          </span>
        </div>
      </div>

      <!-- Context prompts + textarea -->
      <div class="px-5 py-4 space-y-3">
        <div v-if="getAnswer(q.q)">
          <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Na čo sa zamerať:</p>
          <ul class="space-y-1 mb-3">
            <li
              v-for="prompt in q.contextPrompts[getAnswer(q.q)!]"
              :key="prompt"
              class="flex gap-2 text-xs text-slate-500"
            >
              <span class="text-indigo-400 shrink-0 font-bold">→</span>
              <span>{{ prompt }}</span>
            </li>
          </ul>
        </div>

        <textarea
          :value="store.contextTexts[`q${q.q}`] || ''"
          @input="store.setContextText(`q${q.q}`, ($event.target as HTMLTextAreaElement).value)"
          maxlength="500"
          rows="3"
          placeholder="Opíšte svoju situáciu..."
          class="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent placeholder:text-slate-300 transition-shadow"
        />
        <div class="text-right text-xs text-slate-300">
          {{ (store.contextTexts[`q${q.q}`] || '').length }} / 500
        </div>
      </div>
    </div>

    <!-- Final context field -->
    <div class="bg-white rounded-2xl ring-1 ring-slate-200 shadow-sm p-5">
      <div class="flex items-center gap-2 mb-1">
        <span class="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-600 text-xs font-bold flex items-center justify-center shrink-0">+</span>
        <h3 class="font-semibold text-slate-900 text-sm">Čokoľvek ďalšie, čo by nám pomohlo</h3>
      </div>
      <p class="text-xs text-slate-400 mb-3 ml-8">
        Typ zmluvy, história spolupráce, čo vám hovoril účtovník, konkrétne obavy alebo situácie.
      </p>
      <textarea
        :value="store.contextTexts['final'] || ''"
        @input="store.setContextText('final', ($event.target as HTMLTextAreaElement).value)"
        maxlength="1500"
        rows="5"
        placeholder="Doplňujúce informácie..."
        class="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent placeholder:text-slate-300 transition-shadow"
      />
      <div class="text-right text-xs text-slate-300 mt-1">
        {{ (store.contextTexts['final'] || '').length }} / 1500
      </div>
    </div>

    <!-- Actions -->
    <div class="flex justify-between items-center pt-2 pb-6">
      <button
        @click="$emit('back')"
        class="flex items-center gap-1.5 text-slate-400 hover:text-slate-600 font-medium text-sm transition-colors"
      >
        ← Späť
      </button>
      <button
        @click="$emit('submit')"
        :disabled="store.loading"
        class="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-semibold px-8 py-3 rounded-xl transition-colors shadow-lg shadow-indigo-100 disabled:shadow-none"
      >
        <span v-if="store.loading" class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        <span>{{ store.loading ? 'Ukladám...' : 'Pokračovať na výber →' }}</span>
      </button>
    </div>

  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useAssessmentStore, type AnswerLevel } from '@/stores/assessment';
import { QUESTIONS } from '@/data/questions';
import type { Question } from '@/data/questions';

defineEmits<{ submit: []; back: [] }>();
const store = useAssessmentStore();

const total = 11; // 10 questions + final
const filledCount = computed(() => {
  let count = 0;
  for (let i = 1; i <= 10; i++) {
    if ((store.contextTexts[`q${i}`] || '').trim().length > 0) count++;
  }
  if ((store.contextTexts['final'] || '').trim().length > 0) count++;
  return count;
});

function getAnswer(q: number): AnswerLevel | undefined {
  return store.answers.find(a => a.q === q)?.answer;
}

function getAnswerLabel(question: Question, level: AnswerLevel): string {
  return question.options.find(o => o.value === level)?.label ?? level;
}

function getLevelBadgeClass(level: AnswerLevel) {
  if (level === 'HIGH') return 'bg-red-100 text-red-700';
  if (level === 'MEDIUM') return 'bg-amber-100 text-amber-700';
  return 'bg-emerald-100 text-emerald-700';
}

function getLevelDotClass(level: AnswerLevel) {
  if (level === 'HIGH') return 'bg-red-500';
  if (level === 'MEDIUM') return 'bg-amber-500';
  return 'bg-emerald-500';
}
</script>
