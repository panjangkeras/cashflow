# SQL Apply Order

Apply SQL files in this order:

1. `sql/001_init.sql`
2. `sql/002_seed_example.sql`
3. `sql/003_supabase_notes.sql` (optional reference only)

## What each file does

### `001_init.sql`
Creates:
- households
- household_members
- categories
- transactions
- message_logs
- bot_settings
- indexes
- updated_at triggers

### `002_seed_example.sql`
Seeds:
- one household
- owner/member numbers
- default income/expense categories
- initial bot settings

### `003_supabase_notes.sql`
Contains optional verification notes and suggested queries.
