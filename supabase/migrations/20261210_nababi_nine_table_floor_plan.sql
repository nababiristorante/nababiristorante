-- Nababi Ristorante public floor plan: keep the 9 confirmed dining tables active.
-- Preserve old table rows and booking history; only deactivate the 5 outdoor tables.
update public.booking_floor_tables
set is_active = (table_code in (
  'SP-01','SP-02','SP-03','SP-04','SP-05','SP-06',
  'SF-16','SF-01','SF-02'
)),
room_name = case
  when table_code like 'SP-%' then 'Sala Principale'
  when table_code like 'SF-%' then 'Sala dei Fiori'
  else room_name
end,
display_order = case table_code
  when 'SP-01' then 1
  when 'SP-02' then 2
  when 'SP-03' then 3
  when 'SP-04' then 4
  when 'SP-05' then 5
  when 'SP-06' then 6
  when 'SF-16' then 7
  when 'SF-01' then 8
  when 'SF-02' then 9
  else display_order
end
where table_code in (
  'SP-01','SP-02','SP-03','SP-04','SP-05','SP-06',
  'SF-16','SF-01','SF-02',
  'DH-01','DH-02','DH-03','DH-04','DH-05'
);
