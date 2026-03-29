import dotenv from 'dotenv';

dotenv.config();

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const env = {
  port: Number(process.env.PORT ?? 3000),
  appTimezone: process.env.APP_TIMEZONE ?? 'Asia/Jakarta',
  appCurrency: process.env.APP_CURRENCY ?? 'IDR',
  supabaseUrl: required('SUPABASE_URL'),
  supabaseServiceRoleKey: required('SUPABASE_SERVICE_ROLE_KEY'),
  whatsappWebhookSecret: process.env.WHATSAPP_WEBHOOK_SECRET ?? '',
};
