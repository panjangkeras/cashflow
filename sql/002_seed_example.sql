-- 002_seed_example.sql
-- Example seed data. Replace names and phone numbers before production use.
-- Do not commit real household numbers to the repo.

with new_household as (
  insert into households (name)
  values ('Keluarga Rumah')
  returning id
), owner_member as (
  insert into household_members (household_id, name, phone_number, role)
  select id, 'Owner', '6281111111111', 'owner'
  from new_household
  returning household_id
), spouse_member as (
  insert into household_members (household_id, name, phone_number, role)
  select household_id, 'Istri', '6282222222222', 'member'
  from owner_member
), inserted_categories as (
  insert into categories (household_id, name, type, keywords, is_default)
  select household_id, 'Makan', 'expense', array['makan','kopi','sarapan','siang','malam'], false from owner_member
  union all
  select household_id, 'Transport', 'expense', array['bensin','parkir','tol'], false from owner_member
  union all
  select household_id, 'Belanja', 'expense', array['belanja','alfamart','indomaret'], false from owner_member
  union all
  select household_id, 'Listrik', 'expense', array['listrik','pln'], false from owner_member
  union all
  select household_id, 'Lain-lain', 'expense', array[]::text[], true from owner_member
  union all
  select household_id, 'Gaji', 'income', array['gaji'], false from owner_member
  union all
  select household_id, 'Transfer', 'income', array['transfer'], false from owner_member
  union all
  select household_id, 'Lain-lain', 'income', array[]::text[], true from owner_member
  returning household_id
)
insert into bot_settings (household_id)
select id from new_household;
