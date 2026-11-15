# Petal & Crumb — Supabase Setup Instructions

To enable persistence, RLS security policies, and safe RPC functions for Petal & Crumb digital gifts:

### Option 1: Supabase Dashboard SQL Editor (Quickest)
1. Open your Supabase Dashboard: [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Select your project.
3. In the left sidebar, navigate to **SQL Editor**.
4. Open the migration file: `supabase/migrations/20261115_petal_and_crumb_gifts.sql`.
5. Paste the entire SQL contents into a new query window and click **Run**.
6. Verify that `public.gifts` and `public.gift_reactions` appear in the **Table Editor** with RLS enabled.

### Option 2: Supabase CLI
Run from the root of the project:
```bash
supabase db push
```

### Security & Privacy Guarantees
- **Row Level Security (RLS)** is enabled on all tables.
- **Creator Isolation**: Only authenticated creators can query, edit, or delete their own gifts.
- **Protected Recipient Access**: The public and unauthenticated recipients CANNOT execute broad `SELECT` queries on `gifts`. They only access sanitized payloads through the `SECURITY DEFINER` function `get_public_gift()`, which strips sensitive metadata (`creator_id`, email, passcode hashes).
- **Passcode and Expiry Enforcement**: Handled server-side within the database transaction.
