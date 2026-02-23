import { createRouter, createWebHistory } from 'vue-router';
import LandingPage from '@/pages/LandingPage.vue';
import QuestionnairePage from '@/pages/QuestionnairePage.vue';
import PricingPage from '@/pages/PricingPage.vue';
import ReportPage from '@/pages/ReportPage.vue';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/',              name: 'landing',       component: LandingPage },
    { path: '/dotaznik',      name: 'questionnaire', component: QuestionnairePage },
    { path: '/pricing',       name: 'pricing',       component: PricingPage },
    { path: '/report/:token', name: 'report',        component: ReportPage },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: () => ({ top: 0 }),
});
