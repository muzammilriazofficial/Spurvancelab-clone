-- Create contact_messages table for contact form submissions
create table contact_messages (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  message text not null,
  inquiry_type text,
  created_at timestamp with time zone default now()
);

-- Enable RLS
alter table contact_messages enable row level security;

-- Allow anonymous inserts (for public contact form)
create policy "Allow anonymous contact form submissions"
  on contact_messages for insert
  to anon
  with check (true);

-- Allow authenticated reads (for admin dashboard)
create policy "Allow authenticated read access"
  on contact_messages for select
  to authenticated
  using (true);