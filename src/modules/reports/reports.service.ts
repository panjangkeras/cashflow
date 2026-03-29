import { supabase } from '../../lib/supabase.js';

export async function getCurrentDaySummary(householdId: string) {
  const today = new Date().toISOString().slice(0, 10);

  const { data, error } = await supabase
    .from('transactions')
    .select('type, amount')
    .eq('household_id', householdId)
    .eq('transaction_date', today)
    .is('deleted_at', null);

  if (error) throw error;

  let income = 0;
  let expense = 0;

  for (const row of data ?? []) {
    const amount = Number(row.amount ?? 0);
    if (row.type === 'income') income += amount;
    if (row.type === 'expense') expense += amount;
  }

  return { income, expense, net: income - expense };
}

export async function getCurrentMonthSummary(householdId: string) {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, '0');
  const prefix = `${year}-${month}`;

  const { data, error } = await supabase
    .from('transactions')
    .select('type, amount, transaction_date')
    .eq('household_id', householdId)
    .is('deleted_at', null)
    .gte('transaction_date', `${prefix}-01`)
    .lt('transaction_date', month === '12' ? `${year + 1}-01-01` : `${year}-${String(Number(month) + 1).padStart(2, '0')}-01`);

  if (error) throw error;

  let income = 0;
  let expense = 0;

  for (const row of data ?? []) {
    const amount = Number(row.amount ?? 0);
    if (row.type === 'income') income += amount;
    if (row.type === 'expense') expense += amount;
  }

  return { income, expense, net: income - expense };
}
