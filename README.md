# cashflow-wa-bot

Pairing-based WhatsApp cashflow bot for a household using Supabase as the backend database.

## Current architecture

### Dedicated bot number
- Stored in live runtime/session only

This number is used only for pairing/gateway connection.
It is **not** stored as a household member.

### Authorized household users
- Stored in Supabase

Authorized user numbers are stored in the database as `household_members`, not hardcoded in the repo.

## Current status

This project currently contains:
- PRD and command specification docs
- setup and architecture docs
- initial SQL schema and seed files
- TypeScript/Express backend scaffold
- normalized webhook processing flow

## Project structure

- `docs/` — product, setup, command, and architecture docs
- `sql/` — database schema and seed scripts
- `src/` — backend application scaffold

## Important docs

- `docs/PRD.md`
- `docs/COMMANDS.md`
- `docs/SETUP.md`
- `docs/ARCHITECTURE.md`
- `docs/PAIRING_MODE.md`
- `docs/NEXT_STEPS.md`
- `docs/RUNBOOK.md`
- `docs/CHECKLIST.md`
- `docs/SQL_ORDER.md`
- `docs/ENV_VARS.md`
- `docs/TEST_MESSAGES.md`
- `docs/RAILWAY.md`
- `docs/DEPLOY_CHECKLIST.md`
- `docs/ENV_RAILWAY.md`
- `docs/SESSION_NOTE.md`
- `docs/GITHUB_PUSH.md`

## Next implementation steps

1. Install dependencies
2. Configure `.env`
3. Apply SQL schema in Supabase
4. Run the local server
5. Choose the pairing-based WhatsApp gateway
6. Build the provider adapter into the normalized webhook contract
7. Test commands end-to-end

## Development

```bash
npm install
npm run dev
```
