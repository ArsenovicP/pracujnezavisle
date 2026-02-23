<template>
  <div class="min-h-screen bg-slate-50">

    <!-- Header -->
    <header class="bg-white border-b border-slate-200 px-6 py-4 print:hidden">
      <div class="max-w-3xl mx-auto flex items-center justify-between">
        <span class="font-bold text-slate-900 tracking-tight">
          PracujNezávisle<span class="text-indigo-600">.sk</span>
        </span>
        <button
          v-if="report"
          @click="printReport"
          class="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors font-medium"
        >
          🖨 Tlačiť / PDF
        </button>
      </div>
    </header>

    <main class="max-w-3xl mx-auto px-6 py-12">

      <!-- Loading -->
      <div v-if="status === 'loading'" class="text-center py-28">
        <div class="w-12 h-12 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-6" />
        <h2 class="text-lg font-semibold text-slate-700">Načítavam výsledky...</h2>
      </div>

      <!-- Generating -->
      <div v-else-if="status === 'generating'" class="text-center py-28">
        <div class="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <div class="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
        </div>
        <h2 class="text-xl font-bold text-slate-900 mb-2">Správa sa generuje</h2>
        <p class="text-slate-500 mb-6 max-w-sm mx-auto text-sm leading-relaxed">
          Claude analyzuje vašu situáciu na základe Zákonníka práce.<br>
          Zvyčajne trvá 30–60 sekúnd.
        </p>
        <!-- Countdown bar -->
        <div class="max-w-xs mx-auto">
          <div class="h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              class="h-1.5 bg-indigo-500 rounded-full transition-all duration-1000"
              :style="{ width: `${((30 - pollCountdown) / 30) * 100}%` }"
            />
          </div>
          <p class="text-xs text-slate-400 mt-2">Ďalší pokus o {{ pollCountdown }}s</p>
        </div>
      </div>

      <!-- Error -->
      <div v-else-if="status === 'error'" class="text-center py-28">
        <div class="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <span class="text-3xl">✕</span>
        </div>
        <h2 class="text-xl font-bold text-slate-900 mb-2">Správa sa nenašla</h2>
        <p class="text-slate-500 text-sm">Odkaz môže byť neplatný alebo expirovaný (90 dní).</p>
      </div>

      <!-- Report ready -->
      <div v-else-if="status === 'ready' && report" class="space-y-6">

        <!-- Legal disclaimer -->
        <div class="bg-amber-50 border border-amber-200 rounded-xl p-5">
          <p class="text-sm text-amber-800 leading-relaxed">
            <strong class="font-semibold">⚠️ Právne upozornenie:</strong>
            Táto správa je informačný materiál a nepredstavuje právnu radu.
            Vychádza z vašich odpovedí na dotazník — nie z vašej skutočnej zmluvy.
            Pre záväzné posúdenie kontaktujte advokáta alebo daňového poradcu.
          </p>
        </div>

        <!-- Report content -->
        <div
          class="bg-white rounded-2xl ring-1 ring-slate-200 shadow-sm p-8 prose prose-slate max-w-none report-content"
          v-html="report.reportHtml"
        />

        <!-- Contract review -->
        <div v-if="report.contractReviewHtml" class="space-y-4">
          <div class="bg-indigo-50 border border-indigo-200 rounded-xl p-4">
            <p class="text-sm text-indigo-800 font-medium">📄 Kontrola zmluvy — výsledky nižšie</p>
          </div>
          <div
            class="bg-white rounded-2xl ring-1 ring-slate-200 shadow-sm p-8 prose prose-slate max-w-none"
            v-html="report.contractReviewHtml"
          />
        </div>

        <!-- Contract upsell -->
        <div v-else-if="report.product === 'ASSESSMENT'" class="bg-white rounded-2xl ring-1 ring-slate-200 shadow-sm p-6">
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-xl shrink-0">📄</div>
            <div class="flex-1">
              <h3 class="font-bold text-slate-900 mb-1">Toto hodnotenie vás nechráni pred kontrolou</h3>
              <p class="text-slate-600 text-sm mb-4 leading-relaxed">
                Vychádza z vašich odpovedí — nie z vašej skutočnej zmluvy.
                Inšpektori sa pozerajú na zmluvu ako prvé.
              </p>
              <button
                class="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors shadow-sm"
                @click="contractUpsell"
              >
                Nahrať zmluvu na kontrolu — €14,99 →
              </button>
            </div>
          </div>
        </div>

        <!-- Email capture -->
        <div class="bg-white rounded-2xl ring-1 ring-slate-200 shadow-sm p-6">
          <h3 class="font-semibold text-slate-900 mb-1">Dostať správu emailom</h3>
          <p class="text-sm text-slate-500 mb-4">
            Pošleme vám kópiu tejto správy a upozornenie ak nastanú legislatívne zmeny.
          </p>
          <div v-if="!emailSent" class="flex gap-2">
            <input
              v-model="email"
              type="email"
              placeholder="vas@email.sk"
              class="flex-1 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent placeholder:text-slate-300"
            />
            <button
              @click="sendEmail"
              :disabled="sendingEmail"
              class="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors disabled:opacity-50 whitespace-nowrap"
            >
              {{ sendingEmail ? 'Odosielam...' : 'Poslať' }}
            </button>
          </div>
          <p v-else class="text-emerald-700 text-sm font-medium flex items-center gap-2">
            <span class="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs">✓</span>
            Správa odoslaná. Skontrolujte email.
          </p>
        </div>

      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';

const route = useRoute();
const token = route.params.token as string;
const API = import.meta.env.VITE_API_URL || '';

type Status = 'loading' | 'generating' | 'ready' | 'error';
const status = ref<Status>('loading');
const report = ref<{
  reportHtml: string;
  contractReviewHtml: string | null;
  product: string;
  generatedAt: string;
} | null>(null);

const email = ref('');
const emailSent = ref(false);
const sendingEmail = ref(false);

const pollCountdown = ref(30);
let pollTimer: ReturnType<typeof setInterval> | null = null;
let countdownTimer: ReturnType<typeof setInterval> | null = null;

async function fetchReport() {
  try {
    const { data } = await axios.get(`${API}/api/report/${token}`);
    if (data.status === 'generating') {
      status.value = 'generating';
      startPolling();
    } else if (data.status === 'ready') {
      status.value = 'ready';
      report.value = data;
      stopPolling();
    }
  } catch (err: any) {
    if (err.response?.status === 402) {
      status.value = 'error';
    } else {
      status.value = 'error';
    }
  }
}

function startPolling() {
  if (pollTimer) return;
  pollCountdown.value = 30;
  countdownTimer = setInterval(() => {
    pollCountdown.value = Math.max(0, pollCountdown.value - 1);
  }, 1000);
  pollTimer = setInterval(async () => {
    pollCountdown.value = 30;
    await fetchReport();
  }, 30000);
}

function stopPolling() {
  if (pollTimer) clearInterval(pollTimer);
  if (countdownTimer) clearInterval(countdownTimer);
  pollTimer = null;
  countdownTimer = null;
}

async function sendEmail() {
  if (!email.value.includes('@')) return;
  sendingEmail.value = true;
  try {
    await axios.post(`${API}/api/report/${token}/email`, { email: email.value });
    emailSent.value = true;
  } catch {
    // silently fail
  } finally {
    sendingEmail.value = false;
  }
}

function printReport() {
  window.print();
}

function contractUpsell() {
  alert('Kontrola zmluvy — coming soon');
}

onMounted(fetchReport);
onUnmounted(stopPolling);
</script>

<style>
@media print {
  header, .print\:hidden { display: none !important; }
  .report-content { border: none !important; box-shadow: none !important; padding: 0 !important; }
}

.report-content h2 {
  font-size: 1.125rem;
  font-weight: 700;
  margin-top: 1.75rem;
  margin-bottom: 0.625rem;
  color: #0f172a;
  border-bottom: 1px solid #f1f5f9;
  padding-bottom: 0.5rem;
}
.report-content p { margin-bottom: 0.75rem; line-height: 1.75; color: #374151; }
.report-content ul { list-style: disc; padding-left: 1.5rem; margin-bottom: 1rem; }
.report-content li { margin-bottom: 0.25rem; color: #374151; line-height: 1.6; }
.report-content strong { color: #0f172a; }
.report-content .disclaimer { font-size: 0.75rem; color: #94a3b8; border-top: 1px solid #f1f5f9; padding-top: 0.75rem; margin-top: 1.5rem; }
.report-content table { width: 100%; border-collapse: collapse; margin-bottom: 1rem; font-size: 0.875rem; }
.report-content th, .report-content td { border: 1px solid #e2e8f0; padding: 0.5rem 0.75rem; text-align: left; }
.report-content th { background: #f8fafc; font-weight: 600; color: #334155; }
</style>
