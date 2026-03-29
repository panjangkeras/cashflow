import { Router } from 'express';
import { normalizeIncomingWebhookPayload } from './normalize.js';
import { processIncomingWhatsappMessage } from './webhook.service.js';

export const webhookRouter = Router();

webhookRouter.post('/whatsapp', async (req, res) => {
  try {
    const payload = normalizeIncomingWebhookPayload(req.body);
    const response = await processIncomingWhatsappMessage(payload);
    return res.json(response);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return res.status(500).json({ error: message });
  }
});
