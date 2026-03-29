# Architecture — WhatsApp Cashflow Bot

## Core actors

### 1. Bot number
- Dedicated WhatsApp number: `6285239850526`
- Purpose: receive messages, stay paired with the gateway, send replies
- Not stored as a household user

### 2. Household users
- Owner: `628969391238`
- Spouse/member: `6287727539388`
- These numbers are validated against `household_members`

## Message flow

1. Household user sends message to bot number
2. Pairing-based WhatsApp gateway receives the message
3. Gateway forwards a webhook/event to backend
4. Backend normalizes the payload into:
   - `phoneNumber`
   - `text`
   - `messageId`
5. Backend checks whether sender is authorized
6. Backend parses command
7. Backend writes or queries Supabase
8. Backend builds a reply
9. Gateway sends reply back to the user on WhatsApp

## Modules in current scaffold

- `parser` — determines intent and extracts amount/note
- `members` — finds sender by phone number
- `transactions` — stores and deletes transactions
- `reports` — computes daily/monthly summaries
- `logs` — stores inbound/outbound audit logs
- `webhook` — main request entrypoint

## Deployment shape

### Minimal deployment
- one Node.js backend process
- one Supabase project
- one WhatsApp gateway/session store

### Future extension
- dashboard web app
- admin endpoints
- category management
- export/reporting
- more reliable provider integration
