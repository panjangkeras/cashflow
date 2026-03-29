# WhatsApp Integration Notes

This module contains the pairing-based integration scaffolding and runtime support for the WhatsApp bot.

## Current files
- `normalize-phone.ts` — normalizes incoming Indonesian phone numbers
- `baileys.types.ts` — lightweight event typing for incoming Baileys messages
- `baileys.normalize.ts` — maps Baileys events into the app's normalized webhook shape
- `baileys.stub.ts` — passes normalized messages into the app service layer
- `baileys.runtime.ts` — runtime socket scaffold using Baileys
- `qr-state.ts` — stores latest QR and connection state in memory
- `qr.route.ts` — exposes a simple QR page for pairing in browser/server deployments

## Intended flow
1. Baileys receives a WhatsApp message
2. Message is normalized
3. Normalized message is processed by `processIncomingWhatsappMessage()`
4. Reply text is returned
5. Baileys sends the reply back to the sender

## Pairing improvement
For environments like Railway, QR can be viewed via a browser endpoint instead of relying only on terminal output.
