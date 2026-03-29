import { supabase } from '../../lib/supabase.js';

export async function getActiveMemberByPhone(phoneNumber: string) {
  const { data, error } = await supabase
    .from('household_members')
    .select('id, household_id, name, role, phone_number, is_active')
    .eq('phone_number', phoneNumber)
    .eq('is_active', true)
    .maybeSingle();

  if (error) throw error;
  return data;
}
