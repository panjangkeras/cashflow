-- 001_init.sql
-- Initial schema for WhatsApp family cashflow bot

create extension if not exists pgcrypto;

create table if not exists households (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  currency text not null default 'IDR',
  timezone text not null default 'Asia/Jakarta',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists household_members (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null references households(id) on delete cascade,
  name text not null,
  phone_number text not null unique,
  role text not null check (role in ('owner', 'member')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null references households(id) on delete cascade,
  name text not null,
  type text not null check (type in ('income', 'expense')),
  keywords text[] not null default '{}',
  is_active boolean not null default true,
  is_default boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (household_id, name, type)
);

create table if not exists transactions (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null references households(id) on delete cascade,
  member_id uuid not null references household_members(id) on delete restrict,
  type text not null check (type in ('income', 'expense')),
  amount numeric(14,2) not null check (amount > 0),
  category_id uuid references categories(id) on delete set null,
  note text,
  transaction_date date not null,
  source text not null default 'whatsapp',
  raw_message text,
  deleted_at timestamptz null,
  deleted_by_member_id uuid null references household_members(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists message_logs (
  id uuid primary key default gen_random_uuid(),
  household_id uuid null references households(id) on delete set null,
  phone_number text not null,
  message_id text null,
  incoming_text text not null,
  parsed_intent text null,
  status text not null,
  response_text text null,
  error_text text null,
  created_at timestamptz not null default now()
);

create table if not exists bot_settings (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null unique references households(id) on delete cascade,
  allow_delete_last boolean not null default true,
  allow_member_delete_own boolean not null default true,
  default_expense_category_id uuid null references categories(id) on delete set null,
  default_income_category_id uuid null references categories(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_household_members_household_id on household_members(household_id);
create index if not exists idx_categories_household_id on categories(household_id);
create index if not exists idx_transactions_household_id on transactions(household_id);
create index if not exists idx_transactions_member_id on transactions(member_id);
create index if not exists idx_transactions_transaction_date on transactions(transaction_date);
create index if not exists idx_transactions_deleted_at on transactions(deleted_at);
create index if not exists idx_message_logs_phone_number on message_logs(phone_number);
create index if not exists idx_message_logs_created_at on message_logs(created_at);

create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create or replace trigger trg_households_updated_at
before update on households
for each row execute function set_updated_at();

create or replace trigger trg_household_members_updated_at
before update on household_members
for each row execute function set_updated_at();

create or replace trigger trg_categories_updated_at
before update on categories
for each row execute function set_updated_at();

create or replace trigger trg_transactions_updated_at
before update on transactions
for each row execute function set_updated_at();

create or replace trigger trg_bot_settings_updated_at
before update on bot_settings
for each row execute function set_updated_at();
