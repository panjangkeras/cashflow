import { supabase } from '../../lib/supabase.js';
import type { TransactionType } from '../../types/domain.js';

export async function createTransaction(input: {
  householdId: string;
  memberId: string;
  type: TransactionType;
  amount: number;
  note?: string;
  rawMessage: string;
}) {
  const today = new Date().toISOString().slice(0, 10);

  const { data: category } = await supabase
    .from('categories')
    .select('id')
    .eq('household_id', input.householdId)
    .eq('type', input.type)
    .eq('is_default', true)
    .maybeSingle();

  const { data, error } = await supabase
    .from('transactions')
    .insert({
      household_id: input.householdId,
      member_id: input.memberId,
      type: input.type,
      amount: input.amount,
      category_id: category?.id ?? null,
      note: input.note ?? null,
      transaction_date: today,
      raw_message: input.rawMessage,
    })
    .select('id, type, amount, note, transaction_date')
    .single();

  if (error) throw error;
  return data;
}

export async function getRecentTransactions(householdId: string, limit = 5) {
  const { data, error } = await supabase
    .from('transactions')
    .select('id, type, amount, note, transaction_date, created_at')
    .eq('household_id', householdId)
    .is('deleted_at', null)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data ?? [];
}

export async function deleteLastTransaction(memberId: string) {
  const { data: row, error: fetchError } = await supabase
    .from('transactions')
    .select('id')
    .eq('member_id', memberId)
    .is('deleted_at', null)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (fetchError) throw fetchError;
  if (!row) return null;

  const { error } = await supabase
    .from('transactions')
    .update({
      deleted_at: new Date().toISOString(),
      deleted_by_member_id: memberId,
    })
    .eq('id', row.id);

  if (error) throw error;
  return row;
}
