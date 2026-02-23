import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

import { assessmentRouter } from './routes/assessment';
import { checkoutRouter } from './routes/checkout';
import { webhookRouter } from './routes/webhook';
import { reportRouter } from './routes/report';

const app = express();
const PORT = process.env.PORT || 3001;

// ─── Security ────────────────────────────────────────────────────────────────
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: false,
}));

// Stripe webhook needs raw body — mount BEFORE json middleware
app.use('/api/webhook', webhookRouter);

// ─── Body parsing ─────────────────────────────────────────────────────────────
app.use(express.json({ limit: '1mb' }));

// ─── Rate limiting ────────────────────────────────────────────────────────────
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests' },
});
app.use('/api/', limiter);

// Stricter limit for checkout (prevents abuse)
const checkoutLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10,
  message: { error: 'Too many checkout attempts' },
});
app.use('/api/checkout', checkoutLimiter);

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use('/api/assessment', assessmentRouter);
app.use('/api/checkout', checkoutRouter);
app.use('/api/report', reportRouter);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', ts: new Date().toISOString() });
});

// ─── Start ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`PracujNezávisle backend running on port ${PORT}`);
});

export default app;
