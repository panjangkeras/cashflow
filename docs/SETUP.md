# Setup Guide — WhatsApp Cashflow Bot

## 1. Architecture Summary

### Bot number
The WhatsApp bot runs on a dedicated third number:
- Bot number: `6285239850526`

This number is used only for pairing/gateway connection and does **not** belong in `household_members`.

### Authorized household users
These are the users allowed to interact with the bot:
- Owner: `628969391238`
- Spouse: `6287727539388`

These numbers are stored in the database as `household_members`.

## 2. Local development flow

1. Create a Supabase project
2. Apply `sql/001_init.sql`
3. Apply `sql/002_seed_example.sql`
4. Copy `.env.example` to `.env`
5. Fill in the Supabase URL and service role key
6. Install dependencies
7. Start the server
8. Connect a WhatsApp pairing-based gateway to the webhook endpoint

## 3. Environment setup

Create `.env` from `.env.example` and set:

```env
PORT=3000
APP_TIMEZONE=Asia/Jakarta
APP_CURRENCY=IDR
SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
WHATSAPP_WEBHOOK_SECRET=replace-me
WHATSAPP_SESSION_PATH=./sessions
```

## 4. Database setup

Apply SQL files in this order:

1. `sql/001_init.sql`
2. `sql/002_seed_example.sql`

After that, confirm:
- one household exists
- two household members exist
- categories exist
- bot_settings exists

## 5. Webhook contract used by current scaffold

Current backend expects POST JSON to:
- `POST /webhook/whatsapp`

Expected body:

```json
{
  "phoneNumber": "628969391238",
  "text": "keluar 25000 makan siang",
  "messageId": "optional-message-id"
}
```

Expected response:

```json
{
  "reply": "✅ Pengeluaran dicatat ..."
}
```

## 6. Pairing-based gateway note

The current project scaffold does not yet lock into one specific WhatsApp gateway provider. An adapter layer is still needed depending on the actual gateway chosen.

That adapter will be responsible for:
- receiving provider payloads
- normalizing sender phone number
- extracting message text
- forwarding normalized data to the app webhook/service
- sending the reply back through the provider

## 7. Safety notes

- Do not use a primary personal WhatsApp number as the bot number
- Use the dedicated third number only
- Keep Supabase service role key server-side only
- Keep logs for debugging bad parses and gateway issues

## 8. Recommended next steps

1. install dependencies
2. run the server locally
3. connect Supabase
4. choose the pairing-based WhatsApp gateway
5. build the gateway adapter
6. test commands end-to-end
