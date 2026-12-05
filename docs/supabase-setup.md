# Create the `order` table on Supabase

Goal: make a table in Supabase that stores the same orders the app shows now from `src/data/mock-orders.ts`.

Open `src/types/order.ts` next to this guide. Every field in the `Order` type becomes one column.

| Field in the app | Column type | Required? | Default |
|---|---|---|---|
| `order_id` | `int8` (bigint), primary key | yes | auto (identity) |
| `customer` | `text` | yes | none |
| `drink` | `text` | yes | none |
| `size` | `text` | yes | `'medium'` |
| `quantity` | `int4` (integer) | yes | `1` |
| `price` | `int4` (integer, rupiah per cup) | yes | none |
| `status` | `text` | yes | `'pending'` |
| `notes` | `text` | no | none |
| `time` | `timestamptz` | yes | `now()` |

---

## Step 1. Create a project

1. Go to https://supabase.com and sign in.
2. Click **New project**.
3. Choose your organization, give the project a name (for example `coffee-orders`), and set a database password. Save the password somewhere safe.
4. Pick the region closest to you (for Indonesia: Singapore).
5. Click **Create new project** and wait about a minute until it is ready.

## Step 2. Create the table (Table Editor)

1. In the left sidebar, open **Table Editor**.
2. Click **New table**.
3. **Name:** `order`

   > `order` is a reserved word in SQL (as in `ORDER BY`). The Table Editor handles it for you. In the SQL Editor you must write it in double quotes: `public."order"`. Forget the quotes and you get a syntax error.
4. **Description:** optional, for example "Coffee shop orders".
5. Leave **Enable Row Level Security (RLS)** turned on. We add a policy in Step 4.
6. Supabase already adds two columns for you. Keep their settings, but **rename** them to match the app:
   - `id` → rename to **`order_id`** (`int8`, primary key, identity: numbers count up by themselves)
   - `created_at` → rename to **`time`** (`timestamptz`, default `now()`)
7. Click **Add column** for each row below:

   | Name | Type | Default value | Nullable? |
   |---|---|---|---|
   | `customer` | `text` | (empty) | off |
   | `drink` | `text` | (empty) | off |
   | `size` | `text` | `medium` | off |
   | `quantity` | `int4` | `1` | off |
   | `price` | `int4` | (empty) | off |
   | `status` | `text` | `pending` | off |
   | `notes` | `text` | (empty) | **on** |

   "Nullable" is in each column's settings (the gear icon). Off means the column must always have a value.

8. Click **Save**.

> Why is `status` defaulting to `pending`? The app never sends a status when it creates an order. The database fills in `pending` by itself.

## Step 3. Add rules for valid values (SQL Editor)

Right now `status` accepts any text, so someone could save `"banana"`. Let's only allow the values the app knows about.

1. In the left sidebar, open **SQL Editor**.
2. Click **New query**, paste this, and click **Run**:

```sql
alter table public."order"
  add constraint order_size_check
    check (size in ('small', 'medium', 'large')),
  add constraint order_status_check
    check (status in ('pending', 'preparing', 'ready', 'completed', 'cancelled')),
  add constraint order_quantity_check
    check (quantity > 0),
  add constraint order_price_check
    check (price >= 0);
```

You should see **Success. No rows returned**.

## Step 4. Allow the app to read and write (RLS policy)

With RLS on and no policy, the database blocks every request from the app. You get an empty list back and no error message, which confuses a lot of people.

For this class we allow everyone to do everything. **Only do this for practice projects.** A real app needs login and stricter policies.

In **SQL Editor**, run:

```sql
create policy "class demo: anyone can read and write orders"
  on public."order"
  for all
  using (true)
  with check (true);
```

(You can do the same thing in the dashboard: **Authentication → Policies → order → Create policy**.)

## Step 5. Add sample data

In **SQL Editor**, run:

```sql
insert into public."order" (customer, drink, size, quantity, price, status, notes) values
  ('Andi',  'Caffe Latte',  'medium', 2, 32000, 'pending',   'Less sugar'),
  ('Budi',  'Americano',    'large',  1, 28000, 'preparing', null),
  ('Citra', 'Cappuccino',   'small',  1, 30000, 'ready',     'Oat milk'),
  ('Dewi',  'Es Kopi Susu', 'large',  3, 25000, 'completed', null),
  ('Eko',   'Matcha Latte', 'medium', 1, 35000, 'cancelled', 'Customer left');
```

We did not send `order_id` or `time`. Supabase fills them in.

## Step 6. Check your work

1. Go back to **Table Editor → order**. You should see 5 rows.
2. Try to break it. Run this in SQL Editor:

   ```sql
   insert into public."order" (customer, drink, price, status)
   values ('Test', 'Espresso', 25000, 'banana');
   ```

   It should **fail** with `violates check constraint "order_status_check"`. Good: your rule works.

3. Now try it without a status:

   ```sql
   insert into public."order" (customer, drink, price)
   values ('Test', 'Espresso', 25000)
   returning *;
   ```

   It should **succeed**, with `status = pending`, `size = medium` and `quantity = 1`. Those are your defaults at work. Delete the test row afterwards in Table Editor.

## Step 7. Get the keys for the app

1. Click **Connect** at the top of the dashboard (or go to **Project Settings → API Keys**).
2. Copy the **Project URL** and the **publishable key** (it starts with `sb_publishable_`; older projects call it the `anon` key).
3. In the project folder, create a file named `.env.local`:

   ```
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxxxxxx
   ```

The publishable key is safe to use in the browser. **Never** put the `service_role` / secret key in a frontend app.

Restart `npm run dev` after editing `.env.local`. Vite only reads it on start.

The app talks to the table from `src/lib/supabase.ts` (table name `order`) and `src/App.tsx` (`loadOrders`, `addOrder`, `updateOrder`, `deleteOrders`).

---

## Shortcut: do it all with SQL

If you skipped the Table Editor, you can run `supabase/order.sql` in the SQL Editor instead. It does Steps 2 to 5 in one go.
