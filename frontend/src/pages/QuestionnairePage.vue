<template>
  <div class="min-h-screen bg-slate-50">

    <!-- Progress bar — very top, full width -->
    <div class="fixed top-0 left-0 right-0 h-1 bg-slate-200 z-50">
      <div
        class="h-1 bg-indigo-600 transition-all duration-500"
        :style="{ width: progressWidth }"
      />
    </div>

    <!-- Header -->
    <header class="bg-white border-b border-slate-200 px-6 py-4 pt-5">
      <div class="max-w-2xl mx-auto flex items-center justify-between">
        <RouterLink to="/" class="font-bold text-slate-900 tracking-tight">
          PracujNezávisle<span class="text-indigo-600">.sk</span>
        </RouterLink>
        <div class="flex items-center gap-3">
          <template v-if="store.step === 1">
            <span class="text-sm text-slate-400">Otázka</span>
            <span class="bg-indigo-50 text-indigo-700 font-semibold text-sm px-2.5 py-0.5 rounded-lg">
              {{ store.currentQuestion }} / 10
            </span>
          </template>
          <template v-else-if="store.step === 2">
            <span class="text-sm text-slate-500 font-medium">Predbežné výsledky</span>
          </template>
          <template v-else-if="store.step === 3">
            <span class="text-sm text-slate-500 font-medium">Detaily situácie</span>
          </template>
        </div>
      </div>
    </header>

    <!-- Step 1: Questions -->
    <template v-if="store.step === 1">
      <div class="max-w-xl mx-auto px-6 py-14">
        <div v-if="currentQ" class="space-y-8">

          <!-- Question label + title -->
          <div>
            <p class="text-indigo-600 text-xs font-bold uppercase tracking-widest mb-3">
              Otázka {{ currentQ.q }} z 10
            </p>
            <h2 class="text-2xl font-bold text-slate-900 mb-2 leading-snug">{{ currentQ.title }}</h2>
            <p v-if="currentQ.subtitle" class="text-slate-500 text-sm leading-relaxed">{{ currentQ.subtitle }}</p>
          </div>

          <!-- Answer options -->
          <div class="space-y-3">
            <button
              v-for="opt in currentQ.options"
              :key="opt.value"
              @click="selectAnswer(opt.value)"
              class="w-full text-left px-5 py-4 rounded-xl border-2 transition-all duration-150 flex items-start gap-3 group"
              :class="selectedAnswer === opt.value
                ? answerSelectedClass(opt.value)
                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/80'"
            >
              <!-- Risk level dot -->
              <span
                class="w-2.5 h-2.5 rounded-full shrink-0 mt-1.5"
                :class="riskDotClass(opt.value)"
              />
              <span
                class="font-medium text-sm leading-relaxed"
                :class="selectedAnswer === opt.value ? answerTextClass(opt.value) : 'text-slate-700'"
              >
                {{ opt.label }}
              </span>
            </button>
          </div>

          <!-- Navigation -->
          <div class="flex items-center justify-between pt-2">
            <button
              v-if="store.currentQuestion > 1"
              @click="prev"
              class="flex items-center gap-1.5 text-slate-400 hover:text-slate-600 font-medium text-sm transition-colors"
            >
              ← Späť
            </button>
            <div v-else />

            <button
              @click="next"
              :disabled="!selectedAnswer || store.loading"
              class="flex items-center gap-2 font-semibold px-6 py-3 rounded-xl transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
              :class="selectedAnswer
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-100'
                : 'bg-slate-200 text-slate-400'"
            >
              <template v-if="store.loading">
                <span class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Vyhodnocujem...
              </template>
              <template v-else-if="store.currentQuestion < 10">
                Ďalej →
              </template>
              <template v-else>
                Zobraziť výsledky →
              </template>
            </button>
          </div>

        </div>
      </div>
    </template>

    <!-- Step 2: Preliminary results -->
    <template v-else-if="store.step === 2 && store.score">
      <div class="max-w-xl mx-auto px-6 py-14">
        <PreliminaryResult :score="store.score" @continue="store.step = 3" @skip="skipToStep4" />
      </div>
    </template>

    <!-- Step 3: Context texts -->
    <template v-else-if="store.step === 3">
      <div class="max-w-2xl mx-auto px-6 py-14">
        <ContextForm @submit="submitContext" @back="store.step = 2" />
      </div>
    </template>

  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { useAssessmentStore, type AnswerLevel } from '@/stores/assessment';
import { QUESTIONS } from '@/data/questions';
import PreliminaryResult from '@/components/PreliminaryResult.vue';
import ContextForm from '@/components/ContextForm.vue';

const store = useAssessmentStore();
const router = useRouter();

const currentQ = computed(() => QUESTIONS.find(q => q.q === store.currentQuestion));
const selectedAnswer = computed(() => store.currentAnswer(store.currentQuestion)?.answer ?? null);

const progressWidth = computed(() => {
  if (store.step === 1) return `${(store.currentQuestion / 10) * 100}%`;
  if (store.step === 2) return '100%';
  return '100%';
});

function riskDotClass(value: AnswerLevel) {
  if (value === 'HIGH') return 'bg-red-500';
  if (value === 'MEDIUM') return 'bg-amber-500';
  return 'bg-emerald-500';
}

function answerSelectedClass(value: AnswerLevel) {
  if (value === 'HIGH') return 'border-red-500 bg-red-50';
  if (value === 'MEDIUM') return 'border-amber-500 bg-amber-50';
  return 'border-emerald-500 bg-emerald-50';
}

function answerTextClass(value: AnswerLevel) {
  if (value === 'HIGH') return 'text-red-900';
  if (value === 'MEDIUM') return 'text-amber-900';
  return 'text-emerald-900';
}

function selectAnswer(answer: AnswerLevel) {
  store.answerQuestion(store.currentQuestion, answer);
}

function prev() {
  if (store.currentQuestion > 1) store.currentQuestion--;
}

async function next() {
  if (!selectedAnswer.value) return;
  if (store.currentQuestion < 10) {
    store.currentQuestion++;
  } else {
    await store.submitStep1();
  }
}

function skipToStep4() {
  store.skipToStep4();
  router.push('/pricing');
}

async function submitContext() {
  await store.submitStep3();
  router.push('/pricing');
}
</script>
