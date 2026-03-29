import { env } from '../../config/env.js';
import { startBaileysBot } from './baileys.runtime.js';

export async function startWhatsappRuntime() {
  const sessionPath = process.env.WHATSAPP_SESSION_PATH ?? './sessions';
  console.log(`Starting WhatsApp runtime. Session path: ${sessionPath}`);
  return startBaileysBot(sessionPath || env.port.toString());
}
