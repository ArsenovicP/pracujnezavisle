<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white border-b border-gray-200 px-4 py-3">
      <div class="max-w-3xl mx-auto flex items-center justify-between">
        <span class="font-semibold text-gray-900">PracujNezávisle.sk</span>
        <button
          v-if="report"
          @click="printReport"
          class="text-sm text-gray-500 hover:text-gray-700"
        >
          🖨 Tlačiť / PDF
        </button>
      </div>
    </header>

    <main class="max-w-3xl mx-auto px-4 py-10">
      <!-- Loading / generating -->
      <div v-if="status === 'loading'" class="text-center py-24">
        <div class="text-5xl mb-4 animate-pulse">⏳</div>
        <h2 class="text-xl font-semibold text-gray-900 mb-2">Načítavam výsledky...</h2>
      </div>

      <div v-else-if="status === 'generating'" class="text-center py-24">
        <div class="text-5xl mb-4 animate-spin">⚙️</div>
        <h2 class="text-xl font-semibold text-gray-900 mb-2">Správa sa generuje</h2>
        <p class="text-gray-500 mb-6">Trvá to zvyčajne 30–60 sekúnd. Stránka sa automaticky obnoví.</p>
        <div class="text-sm text-gray-400">{{ pollCountdown }}s do ďalšieho pokusu</div>
      </div>

      <!-- Error -->
      <div v-else-if="status === 'error'" class="text-center py-24">
        <div class="text-5xl mb-4">❌</div>
        <h2 class="text-xl font-semibold text-gray-900 mb-2">Správa sa nenašla</h2>
        <p class="text-gray-500">Odkaz môže byť neplatný alebo expirovaný.</p>
      </div>

      <!-- Report ready -->
      <div v-else-if="status === 'ready' && report">
        <!-- Legal disclaimer — ALWAYS shown first -->
        <div class="bg-amber-50 border border-amber-300 rounded-xl p-5 mb-8">
          <p class="text-sm text-amber-800 leading-relaxed">
            <strong>⚠️ Právne upozornenie:</strong>
            Táto správa je informačný materiál a nepredstavuje právnu radu.
            Vychádza z vašich odpovedí na dotazník — nie z vašej skutočnej zmluvy.
            Pre záväzné posúdenie vašej situácie kontaktujte advokáta alebo daňového poradcu.
            PracujNezávisle.sk nenesie zodpovednosť za rozhodnutia prijaté na základe tohto hodnotenia.
          </p>
        </div>

        <!-- Report content (HTML from Claude) -->
        <div
          class="bg-white rounded-2xl border border-gray-200 p-8 prose prose-gray max-w-none report-content"
          v-html="report.reportHtml"
        />

        <!-- Contract review (if included) -->
        <div v-if="report.contractReviewHtml" class="mt-8">
          <div class="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-4">
            <p class="text-sm text-blue-800">
              <strong>Kontrola zmluvy</strong> — výsledky nižšie.
              Pre kontrolu konkrétnej zmluvy ju môžete nahrať cez tlačidlo nižšie.
            </p>
          </div>
          <div
            class="bg-white rounded-2xl border border-gray-200 p-8 prose prose-gray max-w-none"
            v-html="report.contractReviewHtml"
          />
        </div>

        <!-- Contract review upsell (if only assessment purchased) -->
        <div v-else-if="report.product === 'ASSESSMENT'" class="mt-8 bg-blue-50 border border-blue-200 rounded-2xl p-6">
          <div class="flex items-start gap-4">
            <div class="text-3xl">📄</div>
            <div class="flex-1">
              <h3 class="font-bold text-blue-900 mb-1">Toto hodnotenie vás nechráni pred kontrolou</h3>
              <p class="text-blue-800 text-sm mb-4">
                Vychádza z vašich odpovedí — nie z vašej skutočnej zmluvy.
                Inšpektori sa pozerajú na zmluvu ako prvé.
                Pre vyššiu istotu nechajte skontrolovať aj vašu zmluvu.
              </p>
              <button
                class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors"
                @click="contractUpsell"
              >
                Nahrať zmluvu na kontrolu — €14,99 →
              </button>
            </div>
          </div>
        </div>

        <!-- Email capture -->
        <div class="mt-8 bg-gray-50 border border-gray-200 rounded-xl p-6">
          <h3 class="font-semibold text-gray-900 mb-2">Dostať správu emailom</h3>
          <p class="text-sm text-gray-500 mb-4">
            Zákon sa mení. Pošleme vám túto správu aj upozornenie ak nastanú zmeny.
          </p>
          <div v-if="!emailSent" class="flex gap-2">
            <input
              v-model="email"
              type="email"
              placeholder="vas@email.sk"
              class="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              @click="sendEmail"
              :disabled="sendingEmail"
              class="bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              {{ sendingEmail ? 'Odosielam...' : 'Poslať' }}
            </button>
          </div>
          <p v-else class="text-green-700 text-sm">✓ Správa odoslaná. Skontrolujte email.</p>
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

// Polling for report generation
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
      status.value = 'error'; // not paid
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
  // TODO: initiate CONTRACT_ADDON checkout
  alert('Kontrola zmluvy — coming soon');
}

onMounted(fetchReport);
onUnmounted(stopPolling);
</script>

<style>
@media print {
  header, .no-print { display: none !important; }
  .report-content { border: none !important; padding: 0 !important; }
}

/* Style Claude-generated HTML */
.report-content h2 { font-size: 1.25rem; font-weight: 700; margin-top: 2rem; margin-bottom: 0.75rem; color: #111827; border-bottom: 1px solid #e5e7eb; padding-bottom: 0.5rem; }
.report-content p { margin-bottom: 0.75rem; line-height: 1.7; color: #374151; }
.report-content ul { list-style: disc; padding-left: 1.5rem; margin-bottom: 1rem; }
.report-content li { margin-bottom: 0.25rem; color: #374151; }
.report-content .disclaimer { font-size: 0.8rem; color: #9ca3af; border-top: 1px solid #f3f4f6; padding-top: 0.5rem; margin-top: 1rem; }
.report-content table { width: 100%; border-collapse: collapse; margin-bottom: 1rem; font-size: 0.875rem; }
.report-content th, .report-content td { border: 1px solid #e5e7eb; padding: 0.5rem 0.75rem; text-align: left; }
.report-content th { background: #f9fafb; font-weight: 600; }
</style>
