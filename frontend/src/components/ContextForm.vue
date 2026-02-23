<template>
  <div class="space-y-8">
    <div>
      <h2 class="text-2xl font-bold text-gray-900 mb-2">Opíšte svoju situáciu</h2>
      <p class="text-gray-600">
        Vaše odpovede sú zvýraznené. Ku každej otázke môžete doplniť kontext —
        čím viac detailov, tým presnejšia analýza.
      </p>
      <p class="text-sm text-gray-400 mt-1">
        Vyplnili ste {{ filledCount }} z {{ total }} polí. Polia sú nepovinné.
      </p>
    </div>

    <!-- Per-question context fields -->
    <div v-for="q in QUESTIONS" :key="q.q" class="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
      <div class="flex items-start gap-3">
        <span class="font-bold text-gray-400 text-sm mt-0.5 w-6 shrink-0">{{ q.q }}.</span>
        <div class="flex-1 min-w-0">
          <p class="font-semibold text-gray-900 mb-2">{{ q.title }}</p>

          <!-- Highlight their chosen answer -->
          <div v-if="getAnswer(q.q)" class="inline-flex items-center gap-2 mb-4">
            <span class="text-sm" :class="getLevelColor(getAnswer(q.q)!)">
              {{ getLevelEmoji(getAnswer(q.q)!) }}
            </span>
            <span class="text-sm font-medium text-gray-700">
              {{ getAnswerLabel(q, getAnswer(q.q)!) }}
            </span>
          </div>

          <!-- Sub-question prompts for this choice -->
          <div v-if="getAnswer(q.q)" class="mb-3">
            <p class="text-xs font-medium text-gray-500 mb-1">Na čo sa zamerať:</p>
            <ul class="text-xs text-gray-500 space-y-1">
              <li v-for="prompt in q.contextPrompts[getAnswer(q.q)!]" :key="prompt" class="flex gap-1.5">
                <span class="shrink-0">→</span>
                <span>{{ prompt }}</span>
              </li>
            </ul>
          </div>

          <!-- Text area -->
          <textarea
            :value="store.contextTexts[`q${q.q}`] || ''"
            @input="store.setContextText(`q${q.q}`, ($event.target as HTMLTextAreaElement).value)"
            maxlength="500"
            rows="3"
            placeholder="Opíšte svoju situáciu..."
            class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <div class="text-right text-xs text-gray-400 mt-1">
            {{ (store.contextTexts[`q${q.q}`] || '').length }} / 500
          </div>
        </div>
      </div>
    </div>

    <!-- Final context field -->
    <div class="bg-white rounded-xl border border-gray-200 p-6">
      <h3 class="font-semibold text-gray-900 mb-2">Čokoľvek ďalšie, čo by nám pomohlo</h3>
      <p class="text-sm text-gray-500 mb-3">
        Typ zmluvy, história spolupráce, čo vám hovoril účtovník, konkrétne obavy alebo situácie.
      </p>
      <textarea
        :value="store.contextTexts['final'] || ''"
        @input="store.setContextText('final', ($event.target as HTMLTextAreaElement).value)"
        maxlength="1500"
        rows="5"
        placeholder="Doplňujúce informácie..."
        class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      <div class="text-right text-xs text-gray-400 mt-1">
        {{ (store.contextTexts['final'] || '').length }} / 1500
      </div>
    </div>

    <!-- Actions -->
    <div class="flex justify-between items-center pt-2">
      <button @click="$emit('back')" class="text-gray-500 hover:text-gray-700 font-medium">
        ← Späť
      </button>
      <button
        @click="$emit('submit')"
        :disabled="store.loading"
        class="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-semibold px-8 py-3 rounded-xl transition-colors"
      >
        <span v-if="store.loading">Ukladám...</span>
        <span v-else>Pokračovať na výber →</span>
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

function getLevelEmoji(level: AnswerLevel) {
  return level === 'HIGH' ? '🔴' : level === 'MEDIUM' ? '🟡' : '🟢';
}

function getLevelColor(level: AnswerLevel) {
  return level === 'HIGH' ? 'text-red-500' : level === 'MEDIUM' ? 'text-amber-500' : 'text-green-500';
}
</script>
