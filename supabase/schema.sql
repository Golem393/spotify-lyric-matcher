-- Tournament results table
-- Stores the outcome of each bracket battle a user plays.

create table if not exists tournament_results (
  id           uuid primary key default gen_random_uuid(),
  user_id      text not null,
  mode         text not null check (mode in ('artists', 'tracks')),
  winner_id    text not null,
  winner_label text not null,
  winner_img   text,
  bracket_size int  not null,
  created_at   timestamptz not null default now()
);

-- Fast lookups by user, most recent first
create index if not exists idx_tournament_results_user
  on tournament_results (user_id, created_at desc);
