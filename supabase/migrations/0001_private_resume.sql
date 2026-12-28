create extension if not exists pgcrypto;

create table if not exists public.portfolio_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.portfolio_admins enable row level security;
drop policy if exists "Admins can read their own membership" on public.portfolio_admins;
create policy "Admins can read their own membership"
  on public.portfolio_admins for select to authenticated
  using (user_id = (select auth.uid()));

create table if not exists public.resume_versions (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null unique,
  original_name text not null,
  size_bytes bigint not null check (size_bytes > 0 and size_bytes <= 12582912),
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  published_at timestamptz
);

create unique index if not exists resume_versions_one_published
  on public.resume_versions (status) where status = 'published';

alter table public.resume_versions enable row level security;
drop policy if exists "Admins can read resume versions" on public.resume_versions;
create policy "Admins can read resume versions"
  on public.resume_versions for select to authenticated
  using (exists (select 1 from public.portfolio_admins a where a.user_id = (select auth.uid())));

drop policy if exists "Admins can upload resume versions" on public.resume_versions;
create policy "Admins can upload resume versions"
  on public.resume_versions for insert to authenticated
  with check (
    exists (select 1 from public.portfolio_admins a where a.user_id = (select auth.uid()))
    and created_by = (select auth.uid())
    and status = 'draft'
  );

drop policy if exists "Admins can delete draft resume versions" on public.resume_versions;
create policy "Admins can delete draft resume versions"
  on public.resume_versions for delete to authenticated
  using (
    status = 'draft'
    and exists (select 1 from public.portfolio_admins a where a.user_id = (select auth.uid()))
  );

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('resume-files', 'resume-files', false, 12582912, array['application/pdf'])
on conflict (id) do update set public = false, file_size_limit = 12582912, allowed_mime_types = array['application/pdf'];

drop policy if exists "Portfolio admins can read resume files" on storage.objects;
create policy "Portfolio admins can read resume files"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'resume-files'
    and exists (select 1 from public.portfolio_admins a where a.user_id = (select auth.uid()))
  );

drop policy if exists "Portfolio admins can upload resume files" on storage.objects;
create policy "Portfolio admins can upload resume files"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'resume-files'
    and exists (select 1 from public.portfolio_admins a where a.user_id = (select auth.uid()))
  );

drop policy if exists "Portfolio admins can remove resume files" on storage.objects;
create policy "Portfolio admins can remove resume files"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'resume-files'
    and exists (select 1 from public.portfolio_admins a where a.user_id = (select auth.uid()))
  );

create or replace function public.publish_resume_version(version_to_publish uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1 from public.portfolio_admins a where a.user_id = (select auth.uid())
  ) then
    raise exception 'Not authorized';
  end if;

  if not exists (
    select 1 from public.resume_versions r where r.id = version_to_publish and r.status = 'draft'
  ) then
    raise exception 'Resume draft not found';
  end if;

  update public.resume_versions set status = 'archived'
  where status = 'published';

  update public.resume_versions
    set status = 'published', published_at = now()
    where id = version_to_publish and status = 'draft';
end;
$$;

revoke all on function public.publish_resume_version(uuid) from public;
grant execute on function public.publish_resume_version(uuid) to authenticated;
