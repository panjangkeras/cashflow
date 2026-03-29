import express from 'express';
import { webhookRouter } from './modules/webhook/webhook.route.js';

export function createApp() {
  const app = express();

  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.use('/webhook', webhookRouter);

  return app;
}
