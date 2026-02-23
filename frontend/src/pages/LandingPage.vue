<template>
  <div class="min-h-screen">
    <!-- Hero -->
    <header class="bg-white border-b border-gray-200 px-4 py-4">
      <div class="max-w-4xl mx-auto flex items-center justify-between">
        <span class="font-bold text-gray-900 text-lg">PracujNezávisle.sk</span>
        <span class="text-sm text-gray-500">Informačný nástroj</span>
      </div>
    </header>

    <main class="max-w-4xl mx-auto px-4 py-16">
      <!-- Hero section -->
      <div class="text-center mb-16">
        <div class="inline-block bg-red-50 text-red-700 text-sm font-medium px-3 py-1 rounded-full mb-6">
          🚨 Inšpektorát práce intenzifikuje kontroly švarcsystému
        </div>
        <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
          Pracujete ako SZČO?<br>
          <span class="text-blue-600">Zistite vaše riziko.</span>
        </h1>
        <p class="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          2-minútový dotazník zdarma. Personalizovaná analýza vašej situácie na základe platného Zákonníka práce.
        </p>

        <button
          @click="start"
          class="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg px-8 py-4 rounded-xl shadow-lg transition-colors"
        >
          Skontrolovať svoju situáciu →
        </button>

        <p class="text-sm text-gray-400 mt-4">
          Dotazník je úplne zadarmo. Platíte iba ak chcete kompletnú analýzu.
        </p>
      </div>

      <!-- How it works -->
      <div class="grid md:grid-cols-3 gap-8 mb-16">
        <div class="text-center">
          <div class="text-4xl mb-3">📋</div>
          <h3 class="font-semibold text-gray-900 mb-2">Krok 1 — Dotazník</h3>
          <p class="text-gray-500 text-sm">10 jednoduchých otázok. Len kliknutia, žiadne písanie. Cca 2 minúty.</p>
        </div>
        <div class="text-center">
          <div class="text-4xl mb-3">⚡</div>
          <h3 class="font-semibold text-gray-900 mb-2">Krok 2 — Predbežné výsledky</h3>
          <p class="text-gray-500 text-sm">Okamžité vyhodnotenie vašich odpovedí. Zistíte, kde je riziko.</p>
        </div>
        <div class="text-center">
          <div class="text-4xl mb-3">📊</div>
          <h3 class="font-semibold text-gray-900 mb-2">Krok 3 — Kompletná analýza</h3>
          <p class="text-gray-500 text-sm">Personalizovaný akčný plán + stratégia obrany. €9,99.</p>
        </div>
      </div>

      <!-- What's in the report -->
      <div class="bg-white rounded-2xl border border-gray-200 p-8 mb-16">
        <h2 class="text-2xl font-bold text-gray-900 mb-6">Čo dostanete v kompletnej analýze</h2>
        <div class="grid md:grid-cols-2 gap-4">
          <div v-for="item in reportFeatures" :key="item" class="flex items-start gap-3">
            <span class="text-green-500 font-bold mt-0.5">✓</span>
            <span class="text-gray-700">{{ item }}</span>
          </div>
        </div>
      </div>

      <!-- Legal disclaimer -->
      <div class="bg-amber-50 border border-amber-200 rounded-xl p-6 text-sm text-amber-800">
        <strong>Právne upozornenie:</strong> PracujNezávisle.sk je informačný nástroj.
        Neposkytuje právne poradenstvo a nemá žiadnu právnu záväznosť.
        Pre záväzné posúdenie vašej situácie kontaktujte advokáta alebo daňového poradcu.
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();
const start = () => router.push('/dotaznik');

const reportFeatures = [
  'Analýza každého rizikového faktora s citáciou §',
  'Konkrétny akčný plán zoradený podľa priority',
  'Červené vlajky — čo prestať písať v emailoch',
  'Stratégia obrany pre prípad kontroly inšpektorátu',
  'Odhadované riziko po implementácii zmien',
  'Tipované otázky inšpektora a ako odpovedať',
  'Licenčná zmluva — je relevantná pre vás?',
  'Citácie platného Zákonníka práce (2026)',
];
</script>
