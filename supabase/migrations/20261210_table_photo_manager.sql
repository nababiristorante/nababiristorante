-- Add one optional administrator-managed photo to each physical dining table.
-- Existing table records and booking history remain unchanged.
alter table public.booking_floor_tables
  add column if not exists image_url text;

comment on column public.booking_floor_tables.image_url is
  'Public Supabase Storage URL for the individual table photo shown in the public normal-booking floor plan.';
