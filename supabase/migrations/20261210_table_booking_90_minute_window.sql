-- Reserve each normal-dining table for 90 minutes from the selected booking date/time.
-- The availability RPC and database trigger use the same interval-overlap rule.

drop index if exists public.bookings_table_slot_uidx;

create or replace function public.nababi_available_floor_tables(
  p_date date,
  p_time time
)
returns table (
  id uuid,
  table_code text,
  room_name text,
  seats integer,
  is_available boolean
)
language sql
security definer
set search_path = public
as $$
  select
    t.id,
    t.table_code,
    t.room_name,
    t.seats,
    not exists (
      select 1
      from public.bookings b
      where b.selected_table_id = t.id
        and coalesce(lower(b.status::text), '') <> 'cancelled'
        and (b.booking_date + b.booking_time) < ((p_date + p_time) + interval '90 minutes')
        and ((b.booking_date + b.booking_time) + interval '90 minutes') > (p_date + p_time)
    ) as is_available
  from public.booking_floor_tables t
  where t.is_active = true
  order by t.display_order;
$$;

revoke all on function public.nababi_available_floor_tables(date,time) from public;
grant execute on function public.nababi_available_floor_tables(date,time) to anon, authenticated;

create or replace function public.nababi_prevent_overlapping_table_booking()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.selected_table_id is null
     or coalesce(lower(new.status::text), '') = 'cancelled' then
    return new;
  end if;

  -- Serialize booking attempts for this table so simultaneous requests cannot race.
  perform 1
  from public.booking_floor_tables t
  where t.id = new.selected_table_id
  for update;

  if exists (
    select 1
    from public.bookings b
    where b.selected_table_id = new.selected_table_id
      and coalesce(lower(b.status::text), '') <> 'cancelled'
      and (tg_op = 'INSERT' or b.id <> new.id)
      and (b.booking_date + b.booking_time) < ((new.booking_date + new.booking_time) + interval '90 minutes')
      and ((b.booking_date + b.booking_time) + interval '90 minutes') > (new.booking_date + new.booking_time)
  ) then
    raise exception 'This table is already booked within 90 minutes of the selected time.'
      using errcode = '23P01';
  end if;

  return new;
end;
$$;

drop trigger if exists trg_nababi_prevent_overlapping_table_booking on public.bookings;
create trigger trg_nababi_prevent_overlapping_table_booking
before insert or update of booking_date, booking_time, selected_table_id, status
on public.bookings
for each row
execute function public.nababi_prevent_overlapping_table_booking();
