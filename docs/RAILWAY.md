# Railway Deploy Guide

## Goal
Deploy the WhatsApp cashflow bot so it can run continuously.

## Important warning
This bot currently uses a pairing-based WhatsApp session model.
If session data is stored only in local container disk, a redeploy/rebuild may require pairing again.

For MVP, this is acceptable if you are okay with occasional re-pairing.

## Files prepared for Railway
- `railway.json`
- `nixpacks.toml`
- `.env.example`

## Required environment variables
Set these in Railway:

- `PORT`
- `APP_TIMEZONE`
- `APP_CURRENCY`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `WHATSAPP_WEBHOOK_SECRET` (optional for current scaffold)
- `WHATSAPP_SESSION_PATH`

Recommended values:

```env
PORT=3000
APP_TIMEZONE=Asia/Jakarta
APP_CURRENCY=IDR
WHATSAPP_SESSION_PATH=./sessions
```

## Deploy steps

1. Push this project to GitHub
2. Create a new Railway project
3. Connect the GitHub repo
4. Set root directory to `bot-wa/cashflow` if needed
5. Add the environment variables
6. Deploy
7. Open the Railway logs
8. Wait for QR output / pairing flow
9. Pair the bot number again if required
10. Test from authorized user numbers

## Notes
- Railway may restart the service after deploys or failures
- If local session storage is lost, the bot may need re-pairing
- For long-term reliability, session persistence should be improved later

## Suggested first tests after deploy
- `Bantuan`
- `Keluar 25rb Makan siang`
- `Masuk 500rb Transfer`
- `Laporan hari ini`
