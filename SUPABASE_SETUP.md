# Petal & Crumb — Supabase Setup Instructions

To enable persistence, RLS security policies, and safe RPC functions for Petal & Crumb digital gifts:

### Option 1: Supabase Dashboard SQL Editor (Quickest)
1. Open your Supabase Dashboard: [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Select your project.
3. In the left sidebar, navigate to **SQL Editor**.
4. Run these migrations in order in **SQL Editor**:
   - First: `supabase/migrations/20261115_petal_and_crumb_gifts.sql`
   - Second: `supabase/migrations/20261213_fix_gift_rpc_and_hamper.sql`
5. Verify that `public.gifts` and `public.gift_reactions` appear in **Table Editor** with RLS enabled and RPC functions `create_public_gift`, `get_public_gift`, `record_gift_open`, and `submit_gift_reaction` exist.
6. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` (for local dev) and in Vercel Project Settings → Environment Variables (for production).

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
