# Environment Variables

Required:
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

Optional/defaulted:
- `PORT` default `3000`
- `APP_TIMEZONE` default `Asia/Jakarta`
- `APP_CURRENCY` default `IDR`
- `WHATSAPP_WEBHOOK_SECRET`
- `WHATSAPP_SESSION_PATH`

## Example

```env
PORT=3000
APP_TIMEZONE=Asia/Jakarta
APP_CURRENCY=IDR
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
WHATSAPP_WEBHOOK_SECRET=replace-me
WHATSAPP_SESSION_PATH=./sessions
```
