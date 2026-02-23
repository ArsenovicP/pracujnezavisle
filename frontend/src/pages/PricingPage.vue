<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white border-b border-gray-200 px-4 py-3">
      <div class="max-w-2xl mx-auto">
        <span class="font-semibold text-gray-900">PracujNezávisle.sk</span>
      </div>
    </header>

    <main class="max-w-2xl mx-auto px-4 py-12">
      <!-- Heading based on risk level -->
      <div class="text-center mb-10">
        <template v-if="riskLevel === 'VYSOKE' || riskLevel === 'STREDNE'">
          <div class="text-5xl mb-4">{{ riskLevel === 'VYSOKE' ? '🔴' : '🟡' }}</div>
          <h1 class="text-2xl font-bold text-gray-900 mb-2">Vaše hodnotenie je pripravené</h1>
          <p class="text-gray-600">Získajte váš osobný akčný plán a stratégiu obrany.</p>
        </template>
        <template v-else-if="riskLevel === 'NIZKE'">
          <div class="text-5xl mb-4">🟢</div>
          <h1 class="text-2xl font-bold text-gray-900 mb-2">Chcete mať väčší pokoj mysle?</h1>
          <p class="text-gray-600">
            Nízke riziko neznamená nulové riziko — inšpektori sa pozerajú na vašu skutočnú zmluvu,
            nie na dotazník.
          </p>
        </template>
        <template v-else>
          <h1 class="text-2xl font-bold text-gray-900 mb-2">Vyberte si hodnotenie</h1>
        </template>
      </div>

      <!-- Error message -->
      <div v-if="store.error" class="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6">
        {{ store.error }}
      </div>

      <!-- Pricing cards -->
      <div class="space-y-4">
        <!-- Bundle — recommended for HIGH/MEDIUM -->
        <div
          class="bg-white rounded-2xl border-2 p-6 relative"
          :class="riskLevel !== 'NIZKE' ? 'border-blue-600' : 'border-gray-200'"
        >
          <div
            v-if="riskLevel !== 'NIZKE'"
            class="absolute -top-3 left-6 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full"
          >
            ✨ ODPORÚČAME
          </div>
          <div class="flex justify-between items-start mb-4">
            <div>
              <h2 class="text-xl font-bold text-gray-900">Analýza + Kontrola zmluvy</h2>
              <p class="text-gray-500 text-sm mt-1">Kompletná analýza rizika + kontrola vašej zmluvy</p>
            </div>
            <div class="text-right shrink-0 ml-4">
              <div class="text-2xl font-bold text-gray-900">€19,99</div>
              <div class="text-xs text-gray-400">jednorazová platba</div>
            </div>
          </div>
          <ul class="text-sm text-gray-600 space-y-2 mb-6">
            <li v-for="f in bundleFeatures" :key="f" class="flex gap-2">
              <span class="text-blue-500 shrink-0">✓</span>{{ f }}
            </li>
          </ul>
          <button
            @click="checkout('BUNDLE')"
            :disabled="store.loading"
            class="w-full py-3 rounded-xl font-semibold transition-colors"
            :class="riskLevel !== 'NIZKE'
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-gray-100 hover:bg-gray-200 text-gray-800'"
          >
            <span v-if="store.loading && selectedProduct === 'BUNDLE'">Presmerovávam...</span>
            <span v-else>Získať analýzu + kontrolu zmluvy →</span>
          </button>
        </div>

        <!-- Assessment only -->
        <div class="bg-white rounded-2xl border border-gray-200 p-6">
          <div class="flex justify-between items-start mb-4">
            <div>
              <h2 class="text-xl font-bold text-gray-900">Len kompletná analýza</h2>
              <p class="text-gray-500 text-sm mt-1">Personalizovaná analýza rizika a akčný plán</p>
            </div>
            <div class="text-right shrink-0 ml-4">
              <div class="text-2xl font-bold text-gray-900">€9,99</div>
              <div class="text-xs text-gray-400">jednorazová platba</div>
            </div>
          </div>
          <ul class="text-sm text-gray-600 space-y-2 mb-6">
            <li v-for="f in assessmentFeatures" :key="f" class="flex gap-2">
              <span class="text-green-500 shrink-0">✓</span>{{ f }}
            </li>
          </ul>
          <button
            @click="checkout('ASSESSMENT')"
            :disabled="store.loading"
            class="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-3 rounded-xl font-semibold transition-colors"
          >
            <span v-if="store.loading && selectedProduct === 'ASSESSMENT'">Presmerovávam...</span>
            <span v-else>Získať analýzu →</span>
          </button>
        </div>
      </div>

      <!-- NIZKE: email capture -->
      <div v-if="riskLevel === 'NIZKE'" class="mt-8 bg-green-50 border border-green-200 rounded-xl p-6">
        <h3 class="font-semibold text-green-900 mb-2">Chcete dostávať upozornenia?</h3>
        <p class="text-sm text-green-700 mb-4">
          Zákon sa mení. Pošleme vám email ak nastanú zmeny, ktoré sa vás môžu týkať.
        </p>
        <div class="flex gap-2">
          <input
            v-model="emailCapture"
            type="email"
            placeholder="vas@email.sk"
            class="flex-1 border border-green-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button
            @click="captureEmail"
            class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
          >
            Zaregistrovať
          </button>
        </div>
        <p v-if="emailCaptured" class="text-green-700 text-sm mt-2">✓ Zaregistrovaní. Ďakujeme!</p>
      </div>

      <!-- Legal disclaimer -->
      <p class="text-center text-xs text-gray-400 mt-8">
        Jednorazová platba. Bez predplatného. Bezpečná platba cez Stripe.
        Výsledky sú informačné, nie právna rada.
      </p>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useAssessmentStore, type Product } from '@/stores/assessment';

const store = useAssessmentStore();
const route = useRoute();
const selectedProduct = ref<Product | null>(null);
const emailCapture = ref('');
const emailCaptured = ref(false);

const riskLevel = computed(() => store.score?.riskLevel ?? null);

async function checkout(product: Product) {
  selectedProduct.value = product;
  await store.initiateCheckout(product);
}

async function captureEmail() {
  if (!emailCapture.value.includes('@')) return;
  // TODO: save email via API
  emailCaptured.value = true;
}

const bundleFeatures = [
  'Analýza každého rizikového faktora s § citáciami',
  'Konkrétny akčný plán zoradený podľa dopadu',
  'Stratégia obrany pre prípad kontroly inšpektorátu',
  'Kontrola vašej zmluvy — klauzula po klauzule',
  'Odporúčané zmeny zmluvy na zníženie rizika',
  'Výsledky na email + 90-dňový prístup',
];

const assessmentFeatures = [
  'Analýza každého rizikového faktora s § citáciami',
  'Konkrétny akčný plán zoradený podľa dopadu',
  'Stratégia obrany pre prípad kontroly inšpektorátu',
  'Výsledky na email + 90-dňový prístup',
];
</script>
