import { defineStore } from 'pinia';
import axios from 'axios';

export type AnswerLevel = 'LOW' | 'MEDIUM' | 'HIGH';
export type RiskLevel = 'NIZKE' | 'STREDNE' | 'VYSOKE';
export type Product = 'ASSESSMENT' | 'BUNDLE' | 'CONTRACT_ADDON';

export interface Answer {
  q: number;
  answer: AnswerLevel;
}

export interface TriggeredFactor {
  q: number;
  level: AnswerLevel;
  label: string;
}

export interface ScoreResult {
  riskLevel: RiskLevel;
  score: number;
  highCount: number;
  triggeredFactors: TriggeredFactor[];
}

const API = import.meta.env.VITE_API_URL || '';

export const useAssessmentStore = defineStore('assessment', {
  state: () => ({
    // Step 1
    answers: [] as Answer[],
    currentQuestion: 1,

    // Step 2
    sessionId: null as string | null,
    score: null as ScoreResult | null,

    // Step 3
    contextTexts: {} as Record<string, string>,

    // State
    step: 1 as 1 | 2 | 3 | 4, // 1=questions, 2=preliminary, 3=context, 4=pricing
    loading: false,
    error: null as string | null,
  }),

  getters: {
    isComplete: (s) => s.answers.length === 10,
    currentAnswer: (s) => (q: number) => s.answers.find(a => a.q === q),
    filledContextCount: (s) =>
      Object.values(s.contextTexts).filter(v => v.trim().length > 0).length,
  },

  actions: {
    answerQuestion(q: number, answer: AnswerLevel) {
      const existing = this.answers.findIndex(a => a.q === q);
      if (existing >= 0) {
        this.answers[existing].answer = answer;
      } else {
        this.answers.push({ q, answer });
      }
    },

    async submitStep1() {
      if (this.answers.length !== 10) return;
      this.loading = true;
      this.error = null;
      try {
        const { data } = await axios.post(`${API}/api/assessment/start`, {
          answers: this.answers,
          userAgent: navigator.userAgent.substring(0, 200),
        });
        this.sessionId = data.sessionId;
        this.score = data.score;
        this.step = 2;
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Nastala chyba. Skúste znova.';
      } finally {
        this.loading = false;
      }
    },

    async submitStep3() {
      if (!this.sessionId) return;
      this.loading = true;
      this.error = null;
      try {
        await axios.post(`${API}/api/assessment/context`, {
          sessionId: this.sessionId,
          contextTexts: this.contextTexts,
        });
        this.step = 4; // pricing
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Nastala chyba. Skúste znova.';
      } finally {
        this.loading = false;
      }
    },

    skipToStep4() {
      this.step = 4;
    },

    setContextText(key: string, value: string) {
      this.contextTexts[key] = value;
    },

    async initiateCheckout(product: Product) {
      if (!this.sessionId) return;
      this.loading = true;
      this.error = null;
      try {
        const { data } = await axios.post(`${API}/api/checkout`, {
          sessionId: this.sessionId,
          product,
        });
        // Redirect to Stripe
        window.location.href = data.checkoutUrl;
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Platba zlyhala. Skúste znova.';
        this.loading = false;
      }
    },
  },
});
