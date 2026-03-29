import type { IncomingWhatsappWebhook } from '../../types/webhook.js';
import type { BaileysTextMessageEvent } from './baileys.types.js';
import { normalizeIndonesianPhoneNumber } from './normalize-phone.js';

export function normalizeBaileysMessage(event: BaileysTextMessageEvent): IncomingWhatsappWebhook | null {
  const remoteJid = event.key?.remoteJid ?? '';
  const remoteJidAlt = event.key?.remoteJidAlt ?? '';
  const messageId = event.key?.id ?? null;
  const conversation = event.message?.conversation ?? event.message?.extendedTextMessage?.text ?? '';

  if (!conversation) return null;
  if (event.key?.fromMe) return null;

  const candidateJid = remoteJidAlt || remoteJid;
  const phoneNumber = normalizeIndonesianPhoneNumber(candidateJid);
  if (!phoneNumber) return null;

  return {
    phoneNumber,
    text: conversation.trim(),
    messageId,
  };
}
