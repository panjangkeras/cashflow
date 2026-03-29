/*
  Example-only scaffold for a future Baileys socket bootstrap.
  This file intentionally avoids importing Baileys directly until dependencies are installed.

  Intended flow:
  1. initialize auth/session state
  2. create socket
  3. print QR when pairing is required
  4. listen for incoming messages
  5. normalize inbound messages
  6. process message through business logic
  7. send reply back via WhatsApp

  Pseudocode shape:

  import makeWASocket, { useMultiFileAuthState, DisconnectReason } from '@whiskeysockets/baileys'
  import qrcode from 'qrcode-terminal'
  import { normalizeBaileysMessage } from './baileys.normalize'
  import { processIncomingWhatsappMessage } from '../webhook/webhook.service'

  export async function startWhatsappBot() {
    const { state, saveCreds } = await useMultiFileAuthState('./sessions')
    const sock = makeWASocket({ auth: state, printQRInTerminal: true })

    sock.ev.on('creds.update', saveCreds)

    sock.ev.on('messages.upsert', async ({ messages }) => {
      for (const message of messages) {
        const normalized = normalizeBaileysMessage(message)
        if (!normalized) continue

        const response = await processIncomingWhatsappMessage(normalized)
        await sock.sendMessage(message.key.remoteJid!, { text: response.reply })
      }
    })
  }
*/

export function baileysBootstrapPlaceholder() {
  return 'Install Baileys and replace this placeholder with the real socket bootstrap.';
}
