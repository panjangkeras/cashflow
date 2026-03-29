import { processIncomingWhatsappMessage } from '../webhook/webhook.service.js';
import { normalizeBaileysMessage } from './baileys.normalize.js';
import type { BaileysTextMessageEvent } from './baileys.types.js';

export async function handleBaileysMessage(event: BaileysTextMessageEvent) {
  const normalized = normalizeBaileysMessage(event);
  if (!normalized) return null;

  const response = await processIncomingWhatsappMessage(normalized);

  return {
    to: normalized.phoneNumber,
    message: response.reply,
  };
}
