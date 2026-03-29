import { parseCommand } from '../parser/parser.js';
import { getActiveMemberByPhone } from '../members/members.service.js';
import { createTransaction, deleteLastTransaction, getRecentTransactions } from '../transactions/transactions.service.js';
import { getCurrentDaySummary, getCurrentMonthSummary } from '../reports/reports.service.js';
import { logMessage } from '../logs/logs.service.js';
import type { IncomingWhatsappWebhook, OutgoingWhatsappReply } from '../../types/webhook.js';
import { capitalizeFirst } from '../../lib/text.js';

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

function helpText(): string {
  return [
    'Perintah yang bisa dipakai:',
    '- Keluar 25rb Makan siang',
    '- Masuk 500rb Transfer',
    '- Laporan hari ini',
    '- Laporan bulan ini',
    '- Transaksi terakhir',
    '- Hapus transaksi terakhir',
  ].join('\n');
}

export async function processIncomingWhatsappMessage(payload: IncomingWhatsappWebhook): Promise<OutgoingWhatsappReply> {
  const phoneNumber = String(payload.phoneNumber ?? '').trim();
  const text = String(payload.text ?? '').trim();
  const messageId = payload.messageId ? String(payload.messageId) : null;

  if (!phoneNumber || !text) {
    throw new Error('Phone number dan text wajib diisi.');
  }

  const member = await getActiveMemberByPhone(phoneNumber);

  if (!member) {
    const responseText = 'Nomor ini belum terdaftar di bot cashflow.';
    await logMessage({
      phoneNumber,
      messageId,
      incomingText: text,
      parsedIntent: null,
      status: 'unauthorized',
      responseText,
    });
    return { reply: responseText };
  }

  const parsed = parseCommand(text);

  if (parsed.intent === 'expense.create' || parsed.intent === 'income.create') {
    if (!parsed.amount || !parsed.note) {
      const responseText = 'Formatnya belum kebaca. Coba tulis: Keluar 25rb Makan siang';
      await logMessage({
        householdId: member.household_id,
        phoneNumber,
        messageId,
        incomingText: text,
        parsedIntent: parsed.intent,
        status: 'invalid_format',
        responseText,
      });
      return { reply: responseText };
    }

    const record = await createTransaction({
      householdId: member.household_id,
      memberId: member.id,
      type: parsed.intent === 'expense.create' ? 'expense' : 'income',
      amount: parsed.amount,
      note: parsed.note,
      rawMessage: parsed.rawText,
    });

    const displayNote = capitalizeFirst(record.note ?? '-');
    const responseText = `${parsed.intent === 'expense.create' ? '✅ Pengeluaran berhasil dicatat.' : '✅ Pemasukan berhasil dicatat.'}\nNominal: ${formatRupiah(Number(record.amount))}\nCatatan: ${displayNote}`;
    await logMessage({
      householdId: member.household_id,
      phoneNumber,
      messageId,
      incomingText: text,
      parsedIntent: parsed.intent,
      status: 'ok',
      responseText,
    });
    return { reply: responseText };
  }

  if (parsed.intent === 'report.daily' || parsed.intent === 'balance.daily') {
    const summary = await getCurrentDaySummary(member.household_id);
    const responseText = `📊 Laporan Hari Ini\nPemasukan: ${formatRupiah(summary.income)}\nPengeluaran: ${formatRupiah(summary.expense)}\nSelisih: ${formatRupiah(summary.net)}`;
    await logMessage({
      householdId: member.household_id,
      phoneNumber,
      messageId,
      incomingText: text,
      parsedIntent: parsed.intent,
      status: 'ok',
      responseText,
    });
    return { reply: responseText };
  }

  if (parsed.intent === 'report.monthly' || parsed.intent === 'balance.monthly') {
    const summary = await getCurrentMonthSummary(member.household_id);
    const responseText = `📅 Laporan Bulan Ini\nPemasukan: ${formatRupiah(summary.income)}\nPengeluaran: ${formatRupiah(summary.expense)}\nSelisih: ${formatRupiah(summary.net)}`;
    await logMessage({
      householdId: member.household_id,
      phoneNumber,
      messageId,
      incomingText: text,
      parsedIntent: parsed.intent,
      status: 'ok',
      responseText,
    });
    return { reply: responseText };
  }

  if (parsed.intent === 'transactions.recent') {
    const recent = await getRecentTransactions(member.household_id, 5);
    const lines = recent.length
      ? recent.map((row, index) => `${index + 1}. ${row.type === 'expense' ? 'Keluar' : 'Masuk'} ${formatRupiah(Number(row.amount))} - ${capitalizeFirst(row.note ?? '-')}`)
      : ['Belum ada transaksi.'];
    const responseText = ['🧾 Transaksi Terakhir', ...lines].join('\n');
    await logMessage({
      householdId: member.household_id,
      phoneNumber,
      messageId,
      incomingText: text,
      parsedIntent: parsed.intent,
      status: 'ok',
      responseText,
    });
    return { reply: responseText };
  }

  if (parsed.intent === 'transaction.delete_last') {
    const deleted = await deleteLastTransaction(member.id);
    const responseText = deleted ? '🗑️ Transaksi terakhir berhasil dihapus.' : 'Belum ada transaksi yang bisa dihapus.';
    await logMessage({
      householdId: member.household_id,
      phoneNumber,
      messageId,
      incomingText: text,
      parsedIntent: parsed.intent,
      status: 'ok',
      responseText,
    });
    return { reply: responseText };
  }

  if (parsed.intent === 'help.show' || parsed.intent === 'categories.list') {
    const responseText = helpText();
    await logMessage({
      householdId: member.household_id,
      phoneNumber,
      messageId,
      incomingText: text,
      parsedIntent: parsed.intent,
      status: 'ok',
      responseText,
    });
    return { reply: responseText };
  }

  const responseText = 'Formatnya belum kebaca. Ketik Bantuan buat lihat contoh perintah.';
  await logMessage({
    householdId: member.household_id,
    phoneNumber,
    messageId,
    incomingText: text,
    parsedIntent: parsed.intent,
    status: 'unknown',
    responseText,
  });

  return { reply: responseText };
}
