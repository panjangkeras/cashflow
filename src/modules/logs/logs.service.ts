import { supabase } from '../../lib/supabase.js';

interface LogMessageInput {
  householdId?: string | null;
  phoneNumber: string;
  messageId?: string | null;
  incomingText: string;
  parsedIntent?: string | null;
  status: string;
  responseText?: string | null;
  errorText?: string | null;
}

export async function logMessage(input: LogMessageInput) {
  const { error } = await supabase.from('message_logs').insert({
    household_id: input.householdId ?? null,
    phone_number: input.phoneNumber,
    message_id: input.messageId ?? null,
    incoming_text: input.incomingText,
    parsed_intent: input.parsedIntent ?? null,
    status: input.status,
    response_text: input.responseText ?? null,
    error_text: input.errorText ?? null,
  });

  if (error) throw error;
}
