-- Local Hikvision bridge readiness metadata. No video, audio, credentials or snapshots are stored here.
alter table public.cctv_cameras
  add column if not exists channel_number smallint,
  add column if not exists connection_state text not null default 'not_configured',
  add column if not exists last_seen_at timestamptz,
  add column if not exists connection_note text;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'cctv_cameras_channel_number_check'
      and conrelid = 'public.cctv_cameras'::regclass
  ) then
    alter table public.cctv_cameras
      add constraint cctv_cameras_channel_number_check
      check (channel_number is null or channel_number between 1 and 16);
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'cctv_cameras_connection_state_check'
      and conrelid = 'public.cctv_cameras'::regclass
  ) then
    alter table public.cctv_cameras
      add constraint cctv_cameras_connection_state_check
      check (connection_state in (
        'not_configured',
        'bridge_unavailable',
        'nvr_unreachable',
        'stream_unavailable',
        'ready',
        'degraded'
      ));
  end if;
end $$;

-- Preserve existing camera keys so historical event references remain valid.
-- The four channel-to-room assignments are deliberately left unassigned until
-- the owner confirms the physical camera views on site.
update public.cctv_cameras
set display_name = case camera_key
      when 'dining-1' then 'Camera 1'
      when 'dining-2' then 'Camera 2'
      when 'cash' then 'Camera 3'
      when 'kitchen' then 'Camera 4'
      else display_name
    end,
    area = 'Area da assegnare',
    channel_number = case camera_key
      when 'dining-1' then 1
      when 'dining-2' then 2
      when 'cash' then 3
      when 'kitchen' then 4
      else channel_number
    end,
    connection_state = 'not_configured',
    connection_note = 'Local Bridge test pending; physical area not yet verified',
    display_order = case camera_key
      when 'dining-1' then 1
      when 'dining-2' then 2
      when 'cash' then 3
      when 'kitchen' then 4
      else display_order
    end
where camera_key in ('dining-1', 'dining-2', 'cash', 'kitchen');

create unique index if not exists cctv_cameras_channel_number_uidx
  on public.cctv_cameras(channel_number)
  where channel_number is not null;

create index if not exists cctv_cameras_connection_state_idx
  on public.cctv_cameras(connection_state);
