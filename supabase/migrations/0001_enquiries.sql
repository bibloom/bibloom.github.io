-- Stores project enquiries from the website form.
create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text not null check (char_length(email) <= 200 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$'),
  business_name text not null check (char_length(business_name) between 1 and 160),
  website text check (char_length(website) <= 310),
  service text not null check (char_length(service) <= 100),
  budget text not null check (char_length(budget) <= 60),
  timeline text not null check (char_length(timeline) <= 60),
  description text not null check (char_length(description) between 20 and 4000)
);

alter table public.enquiries enable row level security;

-- Visitors may add an enquiry but can never read, change or delete one.
revoke all on public.enquiries from anon, authenticated;
grant insert (full_name, email, business_name, website, service, budget, timeline, description) on public.enquiries to anon, authenticated;
create policy "Visitors can send an enquiry" on public.enquiries for insert to anon, authenticated with check (true);
