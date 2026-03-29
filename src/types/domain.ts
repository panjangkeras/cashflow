export type TransactionType = 'income' | 'expense';

export type ParsedIntent =
  | 'expense.create'
  | 'income.create'
  | 'balance.daily'
  | 'report.daily'
  | 'balance.monthly'
  | 'report.monthly'
  | 'transactions.recent'
  | 'transaction.delete_last'
  | 'help.show'
  | 'categories.list'
  | 'unknown';

export interface ParsedCommand {
  intent: ParsedIntent;
  amount?: number;
  note?: string;
  rawText: string;
}
