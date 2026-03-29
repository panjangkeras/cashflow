import { createApp } from './app.js';
import { env } from './config/env.js';
import { startWhatsappRuntime } from './modules/whatsapp/start.js';

const app = createApp();

app.listen(env.port, async () => {
  console.log(`cashflow-wa-bot listening on port ${env.port}`);

  try {
    await startWhatsappRuntime();
  } catch (error) {
    console.error('Failed to start WhatsApp runtime:', error);
  }
});
