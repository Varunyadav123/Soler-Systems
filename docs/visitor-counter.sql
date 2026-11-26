create table if not exists public.site_visit_sessions (
    session_id uuid primary key,
    visited_at timestamptz not null default now()
);

create table if not exists public.site_live_visitors (
    visitor_id uuid primary key,
    last_seen timestamptz not null default now()
);

alter table public.site_visit_sessions enable row level security;
alter table public.site_live_visitors enable row level security;

revoke all on public.site_visit_sessions from anon, authenticated;
revoke all on public.site_live_visitors from anon, authenticated;

create or replace function public.track_site_visit(
    p_visitor_id uuid,
    p_session_id uuid,
    p_count_visit boolean default false
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
    visit_total bigint;
    online_total bigint;
begin
    insert into public.site_live_visitors (visitor_id, last_seen)
    values (p_visitor_id, now())
    on conflict (visitor_id) do update set last_seen = excluded.last_seen;

    delete from public.site_live_visitors
    where last_seen < now() - interval '10 minutes';

    if p_count_visit then
        insert into public.site_visit_sessions (session_id)
        values (p_session_id)
        on conflict (session_id) do nothing;
    end if;

    select count(*) into visit_total from public.site_visit_sessions;
    select count(*) into online_total
    from public.site_live_visitors
    where last_seen > now() - interval '90 seconds';

    return jsonb_build_object(
        'total_visits', visit_total,
        'online_now', online_total
    );
end;
$$;

revoke all on function public.track_site_visit(uuid, uuid, boolean) from public;
grant execute on function public.track_site_visit(uuid, uuid, boolean) to anon, authenticated;