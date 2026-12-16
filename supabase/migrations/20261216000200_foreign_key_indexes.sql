-- Covering indexes for foreign keys flagged by the Supabase performance advisor.
-- They keep joins and ON DELETE cascades/set-null fast as tables grow.
create index if not exists audit_logs_actor_idx on public.audit_logs (actor_id);
create index if not exists faces_entries_profile_idx on public.faces_entries (student_profile_id);
create index if not exists faces_entries_submission_idx on public.faces_entries (submission_id);
create index if not exists profile_edit_requests_user_idx on public.profile_edit_requests (user_id);
create index if not exists profile_edit_requests_resolved_by_idx on public.profile_edit_requests (resolved_by);
create index if not exists student_profiles_department_faculty_idx on public.student_profiles (department_id, faculty_id);
create index if not exists verification_records_reviewed_by_idx on public.verification_records (reviewed_by);
