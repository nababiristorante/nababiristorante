-- Store owner-confirmed camera-to-table mappings without assuming camera views.
alter table public.cctv_cameras
  add column if not exists table_assignments text[] not null default '{}';

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'cctv_cameras_table_assignments_check'
      and conrelid = 'public.cctv_cameras'::regclass
  ) then
    alter table public.cctv_cameras
      add constraint cctv_cameras_table_assignments_check
      check (table_assignments <@ array['T1','T2','T3','T4','T5','T6','T7','T8','T9']::text[]);
  end if;
end $$;
