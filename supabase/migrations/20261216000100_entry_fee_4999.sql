-- Launch price is ₦4,999 (was ₦2,999). Only moves the default: an amount an admin
-- has already changed by hand is left alone.
update public.site_content
   set value = '499900'
 where key = 'archive.entry_fee_kobo'
   and value = '299900';
