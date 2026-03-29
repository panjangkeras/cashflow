import type { ParsedCommand } from '../../types/domain.js';

function parseAmount(raw: string): number | undefined {
  const value = raw.trim().toLowerCase();
  if (!value) return undefined;

  const compact = value.replace(/\s+/g, '');

  const unitPatterns: Array<{ regex: RegExp; multiplier: number }> = [
    { regex: /^(\d+(?:[.,]\d+)?)k$/, multiplier: 1000 },
    { regex: /^(\d+(?:[.,]\d+)?)rb$/, multiplier: 1000 },
    { regex: /^(\d+(?:[.,]\d+)?)ribu$/, multiplier: 1000 },
    { regex: /^(\d+(?:[.,]\d+)?)m$/, multiplier: 1000000 },
    { regex: /^(\d+(?:[.,]\d+)?)jt$/, multiplier: 1000000 },
    { regex: /^(\d+(?:[.,]\d+)?)juta$/, multiplier: 1000000 },
  ];

  for (const { regex, multiplier } of unitPatterns) {
    const match = compact.match(regex);
    if (!match) continue;

    const numericPart = match[1].replace(',', '.');
    const parsed = Number(numericPart);
    if (!Number.isFinite(parsed) || parsed <= 0) return undefined;
    return Math.round(parsed * multiplier);
  }

  const normalized = compact.replace(/[.,]/g, '');
  const parsed = Number(normalized);
  if (!Number.isFinite(parsed) || parsed <= 0) return undefined;
  return parsed;
}

export function parseCommand(text: string): ParsedCommand {
  const rawText = text.trim();
  const normalized = rawText.toLowerCase();

  const expenseMatch = normalized.match(/^(keluar|pengeluaran)\s+([0-9a-z.,]+)\s+(.+)$/i);
  if (expenseMatch) {
    return {
      intent: 'expense.create',
      amount: parseAmount(expenseMatch[2]),
      note: expenseMatch[3],
      rawText,
    };
  }

  const incomeMatch = normalized.match(/^(masuk|pemasukan)\s+([0-9a-z.,]+)\s+(.+)$/i);
  if (incomeMatch) {
    return {
      intent: 'income.create',
      amount: parseAmount(incomeMatch[2]),
      note: incomeMatch[3],
      rawText,
    };
  }

  if (normalized === 'saldo hari ini') return { intent: 'balance.daily', rawText };
  if (normalized === 'laporan hari ini') return { intent: 'report.daily', rawText };
  if (normalized === 'saldo bulan ini') return { intent: 'balance.monthly', rawText };
  if (normalized === 'laporan bulan ini') return { intent: 'report.monthly', rawText };
  if (normalized === 'transaksi terakhir' || /^\d+\s+transaksi terakhir$/.test(normalized)) {
    return { intent: 'transactions.recent', rawText };
  }
  if (normalized === 'hapus transaksi terakhir') {
    return { intent: 'transaction.delete_last', rawText };
  }
  if (['help', 'bantuan', 'menu'].includes(normalized)) {
    return { intent: 'help.show', rawText };
  }
  if (normalized === 'kategori' || normalized === 'kategori pemasukan' || normalized === 'kategori pengeluaran') {
    return { intent: 'categories.list', rawText };
  }

  return { intent: 'unknown', rawText };
}
