# Runbook — Toward 'Just Scan QR'

This project is now structured so the remaining runtime steps are concentrated in environment setup and live integration.

## What is already prepared
- product docs
- command spec
- setup docs
- architecture docs
- pairing-mode notes
- SQL schema and example seed
- backend service structure
- normalized webhook flow
- WhatsApp integration scaffolding

## Remaining steps before first real run

### 1. Install dependencies
Run inside `bot-wa/cashflow/`:

```bash
npm install
```

Then add the WhatsApp dependency stack you choose for pairing mode.

### 2. Create `.env`
Copy `.env.example` to `.env` and fill:
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- optional secrets/settings

### 3. Prepare Supabase
Run:
- `sql/001_init.sql`
- `sql/002_seed_example.sql`

Optional:
- review `sql/003_supabase_notes.sql`

### 4. Replace the WhatsApp bootstrap placeholder
Implement the actual pairing-based socket startup using your chosen library.

### 5. Run local dev server
```bash
npm run dev
```

### 6. Scan QR
Once the WhatsApp layer is connected, pair the dedicated bot number used in your live setup.

### 7. Test from authorized numbers
Use the real household numbers that are already stored in Supabase.

## Suggested first tests
- `keluar 25000 makan siang`
- `masuk 500000 transfer`
- `laporan hari ini`
- `laporan bulan ini`
- `transaksi terakhir`
- `hapus transaksi terakhir`
