<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white border-b border-gray-200 px-4 py-3">
      <div class="max-w-2xl mx-auto flex items-center justify-between">
        <RouterLink to="/" class="font-semibold text-gray-900">PracujNezávisle.sk</RouterLink>
        <span class="text-sm text-gray-400">
          <template v-if="store.step === 1">Otázka {{ store.currentQuestion }} / 10</template>
          <template v-else-if="store.step === 2">Predbežné výsledky</template>
          <template v-else-if="store.step === 3">Detaily situácie</template>
        </span>
      </div>
    </header>

    <!-- Step 1: Single question per screen -->
    <template v-if="store.step === 1">
      <div class="max-w-2xl mx-auto px-4 py-12">
        <!-- Progress bar -->
        <div class="w-full bg-gray-200 rounded-full h-2 mb-10">
          <div
            class="bg-blue-600 h-2 rounded-full transition-all duration-300"
            :style="{ width: `${(store.currentQuestion / 10) * 100}%` }"
          />
        </div>

        <div v-if="currentQ" class="space-y-8">
          <div>
            <p class="text-sm font-medium text-blue-600 mb-2">Otázka {{ currentQ.q }} z 10</p>
            <h2 class="text-2xl font-bold text-gray-900 mb-2">{{ currentQ.title }}</h2>
            <p v-if="currentQ.subtitle" class="text-gray-500">{{ currentQ.subtitle }}</p>
          </div>

          <div class="space-y-3">
            <button
              v-for="opt in currentQ.options"
              :key="opt.value"
              @click="selectAnswer(opt.value)"
              class="w-full text-left p-5 rounded-xl border-2 transition-all duration-150 font-medium"
              :class="selectedAnswer === opt.value
                ? 'border-blue-600 bg-blue-50 text-blue-900'
                : 'border-gray-200 bg-white text-gray-800 hover:border-gray-300 hover:bg-gray-50'"
            >
              {{ opt.label }}
            </button>
          </div>

          <!-- Nav buttons -->
          <div class="flex justify-between pt-4">
            <button
              v-if="store.currentQuestion > 1"
              @click="prev"
              class="text-gray-500 hover:text-gray-700 font-medium"
            >
              ← Späť
            </button>
            <div v-else />
            <button
              @click="next"
              :disabled="!selectedAnswer"
              class="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              <template v-if="store.currentQuestion < 10">Ďalej →</template>
              <template v-else>
                <span v-if="store.loading">Vyhodnocujem...</span>
                <span v-else>Zobraziť výsledky →</span>
              </template>
            </button>
          </div>
        </div>
      </div>
    </template>

    <!-- Step 2: Preliminary results -->
    <template v-else-if="store.step === 2 && store.score">
      <div class="max-w-2xl mx-auto px-4 py-12">
        <PreliminaryResult :score="store.score" @continue="store.step = 3" @skip="skipToStep4" />
      </div>
    </template>

    <!-- Step 3: Context texts -->
    <template v-else-if="store.step === 3">
      <div class="max-w-2xl mx-auto px-4 py-12">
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
