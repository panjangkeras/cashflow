# WhatsApp Integration Notes

This module currently contains the pairing-based integration scaffolding for Baileys.

## Current files
- `normalize-phone.ts` — normalizes incoming Indonesian phone numbers
- `baileys.types.ts` — lightweight event typing for incoming Baileys messages
- `baileys.normalize.ts` — maps Baileys events into the app's normalized webhook shape
- `baileys.stub.ts` — passes normalized messages into the app service layer

## What is still needed
- install Baileys dependency
- create actual socket bootstrap/startup module
- render QR in terminal or persist pairing state
- wire outbound replies through `sock.sendMessage`
- persist auth/session state safely
- handle reconnect lifecycle

## Intended flow
1. Baileys receives a WhatsApp message
2. Message is normalized
3. Normalized message is processed by `processIncomingWhatsappMessage()`
4. Reply text is returned
5. Baileys sends the reply back to the sender
