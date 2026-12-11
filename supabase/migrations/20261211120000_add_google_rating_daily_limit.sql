-- Google does not let the daily quota on Places API (New) be lowered, so the
-- google-rating function counts its own calls. One row per day.
create table if not exists public.google_rating_usage (
    day date primary key,
    calls integer not null default 0
);

-- No policies: the browser cannot read or change the count.
alter table public.google_rating_usage enable row level security;
revoke all on public.google_rating_usage from anon, authenticated;

-- Takes one of today's calls. Returns false once max_calls have been used. It is
-- a single statement, so visitors arriving together cannot pass the limit.
create or replace function public.take_google_rating_call(max_calls integer)
returns boolean
language sql
security definer
set search_path = ''
as $$
    with taken as (
        insert into public.google_rating_usage as usage (day, calls)
        select (now() at time zone 'Africa/Johannesburg')::date, 1
        where max_calls > 0
        on conflict (day) do update set calls = usage.calls + 1
        where usage.calls < max_calls
        returning 1
    )
    select exists (select 1 from taken);
$$;

revoke execute on function public.take_google_rating_call(integer) from public, anon, authenticated;
grant execute on function public.take_google_rating_call(integer) to service_role;
