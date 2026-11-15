-- ==============================================================================
-- PETAL & CRUMB — GIFTS SCHEMA & SECURITY DEFINER POLICIES
-- Run this in the Supabase SQL Editor: https://supabase.com/dashboard/project/_/sql
-- ==============================================================================

-- 1. Enable pgcrypto for cryptographically secure slug and passcode hashing
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 2. Create the gifts table
CREATE TABLE IF NOT EXISTS public.gifts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    creator_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    gift_type TEXT NOT NULL CHECK (gift_type IN ('bouquet', 'dessert')),
    recipient_name TEXT,
    sender_name TEXT,
    occasion TEXT,
    configuration JSONB NOT NULL,
    public_slug TEXT UNIQUE NOT NULL,
    is_public BOOLEAN DEFAULT true,
    reveal_at TIMESTAMPTZ NULL,
    expires_at TIMESTAMPTZ NULL,
    passcode_hash TEXT NULL,
    first_opened_at TIMESTAMPTZ NULL,
    view_count INT DEFAULT 0,
    thumbnail_path TEXT NULL,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Create gift reactions table (for recipient love/smile/hug and thank-you notes)
CREATE TABLE IF NOT EXISTS public.gift_reactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    gift_id UUID NOT NULL REFERENCES public.gifts(id) ON DELETE CASCADE,
    reaction_type TEXT NOT NULL,
    message TEXT,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Indexes for fast lookups
CREATE INDEX IF NOT EXISTS idx_gifts_creator_id ON public.gifts(creator_id);
CREATE INDEX IF NOT EXISTS idx_gifts_public_slug ON public.gifts(public_slug);
CREATE INDEX IF NOT EXISTS idx_gift_reactions_gift_id ON public.gift_reactions(gift_id);

-- 5. Updated_at Trigger
CREATE OR REPLACE FUNCTION public.handle_gift_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS tr_gifts_updated_at ON public.gifts;
CREATE TRIGGER tr_gifts_updated_at
    BEFORE UPDATE ON public.gifts
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_gift_updated_at();

-- 6. Enable Row Level Security (RLS)
ALTER TABLE public.gifts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gift_reactions ENABLE ROW LEVEL SECURITY;

-- 7. RLS Policies on `gifts` table:
-- Creators have full CRUD on their own gifts only.
DROP POLICY IF EXISTS "Creators can select their own gifts" ON public.gifts;
CREATE POLICY "Creators can select their own gifts"
ON public.gifts FOR SELECT
TO authenticated
USING (creator_id = auth.uid());

DROP POLICY IF EXISTS "Creators can insert their own gifts" ON public.gifts;
CREATE POLICY "Creators can insert their own gifts"
ON public.gifts FOR INSERT
TO authenticated
WITH CHECK (creator_id = auth.uid());

DROP POLICY IF EXISTS "Creators can update their own gifts" ON public.gifts;
CREATE POLICY "Creators can update their own gifts"
ON public.gifts FOR UPDATE
TO authenticated
USING (creator_id = auth.uid())
WITH CHECK (creator_id = auth.uid());

DROP POLICY IF EXISTS "Creators can delete their own gifts" ON public.gifts;
CREATE POLICY "Creators can delete their own gifts"
ON public.gifts FOR DELETE
TO authenticated
USING (creator_id = auth.uid());

-- NOTE: No broad SELECT policy on public.gifts for anon!
-- Public access happens exclusively via the SECURITY DEFINER RPC below.

-- 8. Secure RPC: get_public_gift (Safe, sanitized public access)
CREATE OR REPLACE FUNCTION public.get_public_gift(
    p_slug TEXT,
    p_passcode TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_gift public.gifts%ROWTYPE;
    v_now TIMESTAMPTZ := timezone('utc'::text, now());
    v_passcode_valid BOOLEAN := false;
BEGIN
    SELECT * INTO v_gift
    FROM public.gifts
    WHERE public_slug = p_slug;

    IF NOT FOUND THEN
        RETURN jsonb_build_object('status', 'not_found', 'message', 'Gift not found');
    END IF;

    IF NOT v_gift.is_public THEN
        RETURN jsonb_build_object('status', 'disabled', 'message', 'This gift has been disabled by its creator');
    END IF;

    IF v_gift.expires_at IS NOT NULL AND v_gift.expires_at < v_now THEN
        RETURN jsonb_build_object('status', 'expired', 'message', 'This gift has expired');
    END IF;

    IF v_gift.reveal_at IS NOT NULL AND v_gift.reveal_at > v_now THEN
        RETURN jsonb_build_object(
            'status', 'scheduled',
            'reveal_at', v_gift.reveal_at,
            'recipient_name', v_gift.recipient_name,
            'occasion', v_gift.occasion
        );
    END IF;

    -- Passcode verification
    IF v_gift.passcode_hash IS NOT NULL AND v_gift.passcode_hash <> '' THEN
        IF p_passcode IS NULL OR p_passcode = '' THEN
            RETURN jsonb_build_object(
                'status', 'passcode_required',
                'recipient_name', v_gift.recipient_name,
                'occasion', v_gift.occasion
            );
        END IF;

        -- Compare hash (support sha256 hex or crypt)
        IF v_gift.passcode_hash = encode(digest(p_passcode, 'sha256'), 'hex') OR v_gift.passcode_hash = p_passcode THEN
            v_passcode_valid := true;
        ELSE
            RETURN jsonb_build_object(
                'status', 'passcode_invalid',
                'message', 'Incorrect passcode',
                'recipient_name', v_gift.recipient_name
            );
        END IF;
    END IF;

    -- Return safe sanitized payload (NEVER expose creator_id, passcode_hash, or other metadata)
    RETURN jsonb_build_object(
        'status', 'success',
        'id', v_gift.id,
        'slug', v_gift.public_slug,
        'gift_type', v_gift.gift_type,
        'recipient_name', v_gift.recipient_name,
        'sender_name', v_gift.sender_name,
        'occasion', v_gift.occasion,
        'configuration', v_gift.configuration,
        'created_at', v_gift.created_at,
        'reveal_at', v_gift.reveal_at
    );
END;
$$;

-- 9. Secure RPC: record_gift_open (Safe timestamp and view count tracking)
CREATE OR REPLACE FUNCTION public.record_gift_open(p_slug TEXT)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    UPDATE public.gifts
    SET 
        first_opened_at = COALESCE(first_opened_at, timezone('utc'::text, now())),
        view_count = COALESCE(view_count, 0) + 1
    WHERE public_slug = p_slug;

    RETURN FOUND;
END;
$$;

-- 10. Secure RPC: submit_gift_reaction
CREATE OR REPLACE FUNCTION public.submit_gift_reaction(
    p_slug TEXT,
    p_reaction TEXT,
    p_message TEXT DEFAULT NULL
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_gift_id UUID;
BEGIN
    SELECT id INTO v_gift_id
    FROM public.gifts
    WHERE public_slug = p_slug AND is_public = true;

    IF NOT FOUND THEN
        RETURN false;
    END IF;

    -- Basic length validation
    IF length(p_reaction) > 50 OR (p_message IS NOT NULL AND length(p_message) > 500) THEN
        RETURN false;
    END IF;

    INSERT INTO public.gift_reactions (gift_id, reaction_type, message)
    VALUES (v_gift_id, p_reaction, p_message);

    RETURN true;
END;
$$;

-- Grant execution permissions on RPCs to authenticated and anon users
GRANT EXECUTE ON FUNCTION public.get_public_gift(TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_gift_open(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_gift_reaction(TEXT, TEXT, TEXT) TO anon, authenticated;
