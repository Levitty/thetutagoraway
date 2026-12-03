-- A test weekly report goes once a day per account (3 Dec 2026): test mode sent to whatever phone the account
-- had saved, as often as asked, so any account could send unlimited SMS paid by Tutagora to any number.
-- weekly-report reads and sets this column. Safe to run twice.
alter table public.report_settings add column if not exists last_test_at timestamptz;
