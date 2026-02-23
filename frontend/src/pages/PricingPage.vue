<template>
  <div class="min-h-screen bg-slate-50">

    <!-- Header -->
    <header class="bg-white border-b border-slate-200 px-6 py-4">
      <div class="max-w-2xl mx-auto">
        <span class="font-bold text-slate-900 tracking-tight">
          PracujNezávisle<span class="text-indigo-600">.sk</span>
        </span>
      </div>
    </header>

    <!-- Risk banner -->
    <div
      v-if="riskLevel"
      class="border-b px-6 py-3"
      :class="riskBannerClass"
    >
      <div class="max-w-2xl mx-auto flex items-center gap-2 text-sm font-medium">
        <span class="w-2 h-2 rounded-full shrink-0" :class="riskDotClass"></span>
        {{ riskBannerText }}
      </div>
    </div>

    <main class="max-w-2xl mx-auto px-6 py-12">

      <!-- Heading -->
      <div class="text-center mb-10">
        <h1 class="text-2xl font-bold text-slate-900 mb-2">Vaše hodnotenie je pripravené</h1>
        <p class="text-slate-500">Vyberte si úroveň analýzy podľa vašej situácie.</p>
      </div>

      <!-- Error -->
      <div v-if="store.error" class="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6 text-sm">
        {{ store.error }}
      </div>

      <!-- Pricing cards -->
      <div class="space-y-4">

        <!-- BUNDLE — recommended -->
        <div
          class="relative bg-white rounded-2xl p-6"
          :class="riskLevel !== 'NIZKE' ? 'ring-2 ring-indigo-600 shadow-xl shadow-indigo-100/50' : 'ring-1 ring-slate-200 shadow-sm'"
        >
          <!-- Recommended badge -->
          <div
            v-if="riskLevel !== 'NIZKE'"
            class="absolute -top-3.5 left-5 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full tracking-wide"
          >
            ✦ ODPORÚČAME
          </div>

          <div class="flex justify-between items-start mb-5">
            <div class="flex-1 mr-4">
              <h2 class="text-lg font-bold text-slate-900">Analýza + Kontrola zmluvy</h2>
              <p class="text-slate-500 text-sm mt-0.5">Komplexná ochrana — analýza rizika aj kontrola zmluvy</p>
            </div>
            <div class="text-right shrink-0">
              <div class="text-3xl font-extrabold text-slate-900">€19,99</div>
              <div class="text-xs text-slate-400 mt-0.5">jednorazová platba</div>
            </div>
          </div>

          <ul class="space-y-2 mb-6">
            <li v-for="f in bundleFeatures" :key="f" class="flex items-start gap-2.5 text-sm text-slate-600">
              <span class="w-4 h-4 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">✓</span>
              {{ f }}
            </li>
          </ul>

          <button
            @click="checkout('BUNDLE')"
            :disabled="store.loading"
            class="w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-150 disabled:opacity-50"
            :class="riskLevel !== 'NIZKE'
              ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200'
              : 'bg-slate-100 hover:bg-slate-200 text-slate-800'"
          >
            <span v-if="store.loading && selectedProduct === 'BUNDLE'" class="flex items-center justify-center gap-2">
              <span class="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
              Presmerovávam...
            </span>
            <span v-else>Získať analýzu + kontrolu zmluvy →</span>
          </button>
        </div>

        <!-- ASSESSMENT only -->
        <div class="bg-white ring-1 ring-slate-200 rounded-2xl p-6 shadow-sm">
          <div class="flex justify-between items-start mb-5">
            <div class="flex-1 mr-4">
              <h2 class="text-lg font-bold text-slate-900">Len kompletná analýza</h2>
              <p class="text-slate-500 text-sm mt-0.5">Personalizovaná analýza rizika a akčný plán</p>
            </div>
            <div class="text-right shrink-0">
              <div class="text-3xl font-extrabold text-slate-900">€9,99</div>
              <div class="text-xs text-slate-400 mt-0.5">jednorazová platba</div>
            </div>
          </div>

          <ul class="space-y-2 mb-6">
            <li v-for="f in assessmentFeatures" :key="f" class="flex items-start gap-2.5 text-sm text-slate-600">
              <span class="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">✓</span>
              {{ f }}
            </li>
          </ul>

          <button
            @click="checkout('ASSESSMENT')"
            :disabled="store.loading"
            class="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 py-3.5 rounded-xl font-semibold text-sm transition-colors disabled:opacity-50"
          >
            <span v-if="store.loading && selectedProduct === 'ASSESSMENT'" class="flex items-center justify-center gap-2">
              <span class="w-4 h-4 border-2 border-slate-400/30 border-t-slate-600 rounded-full animate-spin" />
              Presmerovávam...
            </span>
            <span v-else>Získať analýzu →</span>
          </button>
        </div>
      </div>

      <!-- NIZKE email capture -->
      <div v-if="riskLevel === 'NIZKE'" class="mt-6 bg-emerald-50 border border-emerald-200 rounded-xl p-5">
        <h3 class="font-semibold text-emerald-900 mb-1">Chcete dostávať upozornenia?</h3>
        <p class="text-sm text-emerald-700 mb-3">Zákon sa mení. Pošleme vám email ak nastanú zmeny, ktoré sa vás môžu týkať.</p>
        <div class="flex gap-2">
          <input
            v-model="emailCapture"
            type="email"
            placeholder="vas@email.sk"
            class="flex-1 border border-emerald-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button
            @click="captureEmail"
            class="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Zaregistrovať
          </button>
        </div>
        <p v-if="emailCaptured" class="text-emerald-700 text-sm mt-2 font-medium">✓ Zaregistrovaní. Ďakujeme!</p>
      </div>

      <!-- Trust signals -->
      <div class="mt-8 flex items-center justify-center gap-6 text-xs text-slate-400">
        <span class="flex items-center gap-1.5">🔒 Platba cez Stripe</span>
        <span class="w-px h-3 bg-slate-300"></span>
        <span>Bez predplatného</span>
        <span class="w-px h-3 bg-slate-300"></span>
        <span>Informačný nástroj · nie právna rada</span>
      </div>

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

const riskBannerClass = computed(() => {
  if (riskLevel.value === 'VYSOKE') return 'bg-red-50 border-red-200 text-red-800';
  if (riskLevel.value === 'STREDNE') return 'bg-amber-50 border-amber-200 text-amber-800';
  return 'bg-emerald-50 border-emerald-200 text-emerald-800';
});

const riskDotClass = computed(() => {
  if (riskLevel.value === 'VYSOKE') return 'bg-red-500';
  if (riskLevel.value === 'STREDNE') return 'bg-amber-500';
  return 'bg-emerald-500';
});

const riskBannerText = computed(() => {
  if (riskLevel.value === 'VYSOKE') return 'Vaše predbežné hodnotenie: Vysoké riziko — odporúčame komplexnú analýzu';
  if (riskLevel.value === 'STREDNE') return 'Vaše predbežné hodnotenie: Stredné riziko — odporúčame podrobnú analýzu';
  return 'Vaše predbežné hodnotenie: Nízke riziko';
});

async function checkout(product: Product) {
  selectedProduct.value = product;
  await store.initiateCheckout(product);
}

async function captureEmail() {
  if (!emailCapture.value.includes('@')) return;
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
