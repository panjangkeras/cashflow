# Command Spec — WhatsApp Cashflow Bot

## 1. Supported MVP Commands

### Expense Entry
Accepted patterns:
- `keluar <amount> <note>`
- `pengeluaran <amount> <note>`

Examples:
- `keluar 25000 makan siang`
- `keluar 25.000 makan siang`
- `keluar 25k makan siang`
- `keluar 25rb makan siang`
- `keluar 25ribu makan siang`
- `keluar 22.5k kopi`
- `keluar 22,5rb kopi`
- `pengeluaran 120000 listrik`

Intent:
- `expense.create`

### Income Entry
Accepted patterns:
- `masuk <amount> <note>`
- `pemasukan <amount> <note>`

Examples:
- `masuk 500000 transfer`
- `masuk 500k transfer`
- `masuk 500rb transfer`
- `masuk 2jt gaji`
- `masuk 2.5jt gaji`
- `pemasukan 2.5m bonus`
- `pemasukan 2.5juta bonus`

Intent:
- `income.create`

### Daily Balance / Report
Accepted patterns:
- `saldo hari ini`
- `laporan hari ini`

Intents:
- `balance.daily`
- `report.daily`

### Monthly Balance / Report
Accepted patterns:
- `saldo bulan ini`
- `laporan bulan ini`

Intents:
- `balance.monthly`
- `report.monthly`

### Recent Transactions
Accepted patterns:
- `transaksi terakhir`
- `5 transaksi terakhir`

Intent:
- `transactions.recent`

### Delete Last Transaction
Accepted patterns:
- `hapus transaksi terakhir`

Intent:
- `transaction.delete_last`

### Help / Menu
Accepted patterns:
- `help`
- `bantuan`
- `menu`

Intent:
- `help.show`

### Category Listing
Accepted patterns:
- `kategori`
- `kategori pengeluaran`
- `kategori pemasukan`

Intent:
- `categories.list`

## 2. Parsing Rules

### Amount Parsing
MVP now supports natural chat-friendly formats such as:
- `25000`
- `25.000`
- `25,000`
- `25k`
- `25rb`
- `25ribu`
- `22.5k`
- `22,5rb`
- `2m`
- `2jt`
- `2juta`
- `2.5m`
- `2.5jt`
- `2.5juta`

Interpretation:
- `k`, `rb`, `ribu` = thousand
- `m`, `jt`, `juta` = million

### Note Parsing
Everything after the amount is treated as the note.

Example:
- Input: `keluar 25rb makan siang kantor`
- Amount: `25000`
- Note: `makan siang kantor`

### Sender Attribution
The sender’s WhatsApp number maps to a registered `household_member`.
The system uses this to fill `member_id` automatically.

## 3. Category Resolution

MVP category matching uses keyword matching from the `categories.keywords` array.

Examples:
- `makan`, `sarapan`, `kopi` → `Makan`
- `bensin`, `tol`, `parkir` → `Transport`
- `pln`, `listrik` → `Listrik`
- `belanja`, `alfamart`, `indomaret` → `Belanja`

If no match is found:
- use default category for the transaction type

## 4. Response Templates

### Expense Success
```text
✅ Pengeluaran dicatat
Nominal: Rp25.000
Kategori: Makan
Catatan: makan siang
```

### Income Success
```text
✅ Pemasukan dicatat
Nominal: Rp500.000
Kategori: Transfer
Catatan: transfer
```

### Parsing Error
```text
Format belum kebaca.
Contoh:
keluar 25rb makan siang
masuk 500rb transfer
```

### Unauthorized Sender
```text
Nomor ini belum terdaftar untuk bot cashflow.
```

### Daily Report
```text
📊 Laporan hari ini
Pemasukan: Rp500.000
Pengeluaran: Rp125.000
Selisih: Rp375.000
```

### Monthly Report
```text
📅 Laporan bulan ini
Pemasukan: Rp6.000.000
Pengeluaran: Rp3.250.000
Selisih: Rp2.750.000
```

### Recent Transactions
```text
🧾 5 transaksi terakhir
1. Keluar Rp25.000 - Makan
2. Keluar Rp12.000 - Parkir
3. Masuk Rp500.000 - Transfer
```

### Delete Success
```text
🗑️ Transaksi terakhir berhasil dihapus.
```

## 5. Permission Rules

### Member
Can:
- create income/expense
- view daily/monthly reports
- view recent transactions
- delete their own latest transaction

### Owner
Can:
- everything a member can
- future admin features
- broader correction rights later

## 6. Ambiguity Handling

If a message cannot be classified with confidence:
- do not write to the database
- respond with usage examples
- log the raw message for later parser improvement

## 7. Suggested Command Expansion (Future)

- `laporan minggu ini`
- `10 transaksi terakhir`
- `kategori tambah <nama>`
- `edit transaksi terakhir`
- `budget bulan ini`
- `export bulan ini`
