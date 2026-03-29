import makeWASocket, { DisconnectReason, useMultiFileAuthState, fetchLatestBaileysVersion } from '@whiskeysockets/baileys';
import qrcode from 'qrcode-terminal';
import { Boom } from '@hapi/boom';
import { processIncomingWhatsappMessage } from '../webhook/webhook.service.js';
import { normalizeBaileysMessage } from './baileys.normalize.js';
import { setConnectionState, setLatestQr } from './qr-state.js';

export async function startBaileysBot(sessionPath = './sessions') {
  const { state, saveCreds } = await useMultiFileAuthState(sessionPath);
  const { version } = await fetchLatestBaileysVersion();

  const sock = makeWASocket({
    auth: state,
    version,
    printQRInTerminal: false,
  });

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('connection.update', ({ connection, lastDisconnect, qr }) => {
    if (qr) {
      setLatestQr(qr);
      setConnectionState('pairing');
      console.log('\nScan QR ini dengan nomor bot WhatsApp kamu:\n');
      qrcode.generate(qr, { small: true });
    }

    if (connection === 'open') {
      setConnectionState('open');
      setLatestQr(null);
      console.log('WhatsApp bot connected.');
    }

    if (connection === 'close') {
      setConnectionState('closed');
      const statusCode = (lastDisconnect?.error as Boom | undefined)?.output?.statusCode;
      const shouldReconnect = statusCode !== DisconnectReason.loggedOut;
      console.log(`WhatsApp connection closed. Reconnect: ${shouldReconnect}`);
      if (shouldReconnect) {
        void startBaileysBot(sessionPath);
      }
    }
  });

  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    console.log(`messages.upsert received. type=${type}, count=${messages.length}`);

    for (const message of messages) {
      try {
        console.log('Incoming message key:', message.key);

        const normalized = normalizeBaileysMessage(message);
        console.log('Normalized message:', normalized);

        if (!normalized) continue;

        const response = await processIncomingWhatsappMessage(normalized);
        const remoteJid = message.key?.remoteJid;
        if (!remoteJid) continue;

        console.log(`Sending reply to ${remoteJid}`);
        await sock.sendMessage(remoteJid, { text: response.reply });
      } catch (error) {
        console.error('Failed processing WhatsApp message:', error);
      }
    }
  });

  return sock;
}
