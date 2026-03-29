import type { IncomingWhatsappWebhook } from '../../types/webhook.js';

export function normalizeIncomingWebhookPayload(body: unknown): IncomingWhatsappWebhook {
  const payload = (body ?? {}) as Record<string, unknown>;

  return {
    phoneNumber: String(payload.phoneNumber ?? '').trim(),
    text: String(payload.text ?? '').trim(),
    messageId: payload.messageId ? String(payload.messageId) : null,
  };
}
