<template>
  <div class="min-h-screen bg-slate-50">

    <!-- ─── HERO ─────────────────────────────────────────────────────── -->
    <section class="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 text-white">
      <!-- Nav -->
      <div class="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
        <span class="font-bold text-white text-lg tracking-tight">PracujNezávisle<span class="text-indigo-400">.sk</span></span>
        <span class="text-xs text-slate-400 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">Informačný nástroj · nie právna rada</span>
      </div>

      <!-- Hero content -->
      <div class="max-w-3xl mx-auto px-6 py-20 text-center">
        <!-- Alert badge -->
        <div class="inline-flex items-center gap-2 bg-red-500/20 text-red-300 border border-red-500/30 text-sm font-medium px-4 py-2 rounded-full mb-10">
          <span class="w-2 h-2 rounded-full bg-red-400 animate-pulse shrink-0"></span>
          Inšpektorát práce intenzifikuje kontroly švarcsystému v 2026
        </div>

        <h1 class="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
          Pracujete ako<br>
          <span class="text-indigo-400">SZČO pre jednu firmu?</span>
        </h1>
        <p class="text-xl text-slate-300 mb-10 max-w-xl mx-auto leading-relaxed">
          Zistite, či váš vzťah spĺňa znaky <em>závislej práce</em> podľa § 1 Zákonníka práce —
          a čo s tým robiť.
        </p>

        <!-- Stats -->
        <div class="flex items-center justify-center gap-6 text-sm text-slate-400 mb-10">
          <span class="flex items-center gap-1.5"><span class="text-indigo-400 font-semibold">10</span> otázok</span>
          <span class="w-px h-4 bg-slate-700"></span>
          <span class="flex items-center gap-1.5"><span class="text-indigo-400 font-semibold">2</span> minúty</span>
          <span class="w-px h-4 bg-slate-700"></span>
          <span class="text-emerald-400 font-semibold">Zadarmo</span>
        </div>

        <button
          @click="start"
          class="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-lg px-10 py-4 rounded-xl shadow-2xl shadow-indigo-900/50 transition-all duration-200 hover:scale-105 active:scale-100"
        >
          Skontrolovať svoju situáciu →
        </button>
        <p class="text-sm text-slate-500 mt-4">
          Dotazník je úplne zadarmo. Platíte iba ak chcete kompletnú analýzu.
        </p>
      </div>
    </section>

    <!-- ─── PENALTIES ─────────────────────────────────────────────────── -->
    <section class="bg-red-950/5 border-y border-red-200/60">
      <div class="max-w-5xl mx-auto px-6 py-8">
        <div class="flex flex-wrap items-center justify-center gap-8 text-center">
          <div>
            <div class="text-2xl font-extrabold text-red-600">€4 000 – €200 000</div>
            <div class="text-sm text-slate-500 mt-0.5">pokuta pre firmu</div>
          </div>
          <span class="hidden md:block w-px h-10 bg-red-200"></span>
          <div>
            <div class="text-2xl font-extrabold text-red-600">Min. €8 000</div>
            <div class="text-sm text-slate-500 mt-0.5">pri 2+ súčasných pracovníkoch</div>
          </div>
          <span class="hidden md:block w-px h-10 bg-red-200"></span>
          <div>
            <div class="text-2xl font-extrabold text-red-600">Retroaktívne</div>
            <div class="text-sm text-slate-500 mt-0.5">odvody a dane, min. 3 mesiace späť</div>
          </div>
          <span class="hidden md:block w-px h-10 bg-red-200"></span>
          <div>
            <div class="text-2xl font-extrabold text-slate-700">§ 1 ods. 2 ZP</div>
            <div class="text-sm text-slate-500 mt-0.5">zákonný základ hodnotenia</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── HOW IT WORKS ──────────────────────────────────────────────── -->
    <section class="max-w-5xl mx-auto px-6 py-20">
      <h2 class="text-3xl font-bold text-slate-900 text-center mb-3">Ako to funguje</h2>
      <p class="text-center text-slate-500 mb-12">Tri kroky. Bez registrácie. Bez čakania.</p>

      <div class="grid md:grid-cols-3 gap-8">
        <div v-for="(step, i) in steps" :key="i" class="flex gap-4">
          <div class="w-10 h-10 rounded-xl bg-indigo-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
            {{ i + 1 }}
          </div>
          <div>
            <h3 class="font-semibold text-slate-900 mb-1">{{ step.title }}</h3>
            <p class="text-slate-500 text-sm leading-relaxed">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── REPORT FEATURES ───────────────────────────────────────────── -->
    <section class="bg-white border-y border-slate-200">
      <div class="max-w-5xl mx-auto px-6 py-16">
        <div class="flex items-center gap-3 mb-2">
          <span class="w-8 h-0.5 bg-indigo-600"></span>
          <span class="text-indigo-600 text-sm font-semibold uppercase tracking-wider">Kompletná analýza</span>
        </div>
        <h2 class="text-3xl font-bold text-slate-900 mb-10">Čo dostanete za €9,99</h2>

        <div class="grid md:grid-cols-2 gap-4">
          <div v-for="item in reportFeatures" :key="item" class="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <span class="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">✓</span>
            <span class="text-slate-700 text-sm leading-relaxed">{{ item }}</span>
          </div>
        </div>

        <div class="mt-10 text-center">
          <button
            @click="start"
            class="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors"
          >
            Začať zadarmo →
          </button>
        </div>
      </div>
    </section>

    <!-- ─── LEGAL DISCLAIMER ──────────────────────────────────────────── -->
    <section class="max-w-5xl mx-auto px-6 py-10">
      <div class="bg-amber-50 border border-amber-200 rounded-xl p-5 text-sm text-amber-800 leading-relaxed">
        <strong class="font-semibold">⚠️ Právne upozornenie:</strong> PracujNezávisle.sk je informačný nástroj.
        Neposkytuje právne poradenstvo a nemá žiadnu právnu záväznosť.
        Pre záväzné posúdenie vašej situácie kontaktujte advokáta alebo daňového poradcu.
      </div>
    </section>

  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();
const start = () => router.push('/dotaznik');

const steps = [
  { title: 'Dotazník — 10 otázok', desc: 'Len kliknutia, žiadne písanie. Každá otázka vychádza z konkrétneho § Zákonníka práce.' },
  { title: 'Okamžité predbežné výsledky', desc: 'Ihneď vidíte, kde máte riziko. Bezplatne, bez registrácie.' },
  { title: 'Kompletná analýza (€9,99)', desc: 'Personalizovaný akčný plán, citácie §§, stratégia obrany pre prípad kontroly.' },
];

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
