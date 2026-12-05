-- ANSWER KEY: the `order` table that matches src/types/order.ts
-- (Keep this from students until they've tried designing it themselves.)
-- Note: `order` is a reserved word in SQL, so it must always be written in double quotes.

create table public."order" (
  order_id  bigint generated always as identity primary key,
  customer  text        not null,
  drink     text        not null,
  size      text        not null default 'medium'
            check (size in ('small', 'medium', 'large')),
  quantity  integer     not null default 1 check (quantity > 0),
  price     integer     not null check (price >= 0),  -- rupiah per cup
  status    text        not null default 'pending'
            check (status in ('pending', 'preparing', 'ready', 'completed', 'cancelled')),
  notes     text,
  time      timestamptz not null default now()
);

-- Workshop only: allow the publishable key to read/write everything.
-- In a real app, write proper RLS policies per user.
alter table public."order" enable row level security;
create policy "class demo: anyone can read and write orders"
  on public."order" for all
  using (true) with check (true);

-- Same rows as src/data/mock-orders.ts
insert into public."order" (customer, drink, size, quantity, price, status, notes) values
  ('Andi',  'Caffe Latte',  'medium', 2, 32000, 'pending',   'Less sugar'),
  ('Budi',  'Americano',    'large',  1, 28000, 'preparing', null),
  ('Citra', 'Cappuccino',   'small',  1, 30000, 'ready',     'Oat milk'),
  ('Dewi',  'Es Kopi Susu', 'large',  3, 25000, 'completed', null),
  ('Eko',   'Matcha Latte', 'medium', 1, 35000, 'cancelled', 'Customer left');
