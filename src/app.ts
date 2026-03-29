import express from 'express';
import { webhookRouter } from './modules/webhook/webhook.route.js';
import { qrRouter } from './modules/whatsapp/qr.route.js';

export function createApp() {
  const app = express();

  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.use('/webhook', webhookRouter);
  app.use('/', qrRouter);

  return app;
}
