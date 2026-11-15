-- ==============================================================================
-- PETAL & CRUMB — MIGRATION: GUEST & AUTHENTICATED GIFTS + FIXES
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Ensure gifts table allows guest creators (creator_id nullable)
CREATE TABLE IF NOT EXISTS public.gifts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    creator_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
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

-- If gifts table already existed with NOT NULL on creator_id, make it NULLABLE:
ALTER TABLE public.gifts ALTER COLUMN creator_id DROP NOT NULL;

-- 2. Gift reactions table
CREATE TABLE IF NOT EXISTS public.gift_reactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    gift_id UUID NOT NULL REFERENCES public.gifts(id) ON DELETE CASCADE,
    reaction_type TEXT NOT NULL,
    message TEXT,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Indexes
CREATE INDEX IF NOT EXISTS idx_gifts_creator_id ON public.gifts(creator_id);
CREATE INDEX IF NOT EXISTS idx_gifts_public_slug ON public.gifts(public_slug);
CREATE INDEX IF NOT EXISTS idx_gift_reactions_gift_id ON public.gift_reactions(gift_id);

-- 4. Enable RLS
ALTER TABLE public.gifts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gift_reactions ENABLE ROW LEVEL SECURITY;

-- 5. Policies:
-- Creators can select/update/delete their own gifts
DROP POLICY IF EXISTS "Creators can select their own gifts" ON public.gifts;
CREATE POLICY "Creators can select their own gifts"
ON public.gifts FOR SELECT
TO authenticated
USING (creator_id = auth.uid());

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

-- Allow insert by BOTH authenticated and anon (guests)
DROP POLICY IF EXISTS "Allow insert to gifts" ON public.gifts;
CREATE POLICY "Allow insert to gifts"
ON public.gifts FOR INSERT
TO anon, authenticated
WITH CHECK (
    -- If authenticated, must set creator_id = auth.uid()
    -- If anon, creator_id must be null
    (auth.uid() IS NOT NULL AND (creator_id = auth.uid() OR creator_id IS NULL)) OR
    (auth.uid() IS NULL AND creator_id IS NULL)
);

-- 6. SECURITY DEFINER RPC: get_public_gift (Safe sanitized public access)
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
    v_clean_slug TEXT := lower(trim(p_slug));
BEGIN
    IF v_clean_slug IS NULL OR v_clean_slug = '' THEN
        RETURN jsonb_build_object('status', 'not_found', 'message', 'Invalid link parameter');
    END IF;

    -- Case-insensitive trimmed match
    SELECT * INTO v_gift
    FROM public.gifts
    WHERE lower(trim(public_slug)) = v_clean_slug;

    IF NOT FOUND THEN
        RETURN jsonb_build_object('status', 'not_found', 'message', 'Gift not found in registry');
    END IF;

    IF NOT COALESCE(v_gift.is_public, true) THEN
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
        IF p_passcode IS NULL OR trim(p_passcode) = '' THEN
            RETURN jsonb_build_object(
                'status', 'passcode_required',
                'recipient_name', v_gift.recipient_name,
                'occasion', v_gift.occasion
            );
        END IF;

        IF v_gift.passcode_hash = encode(digest(trim(p_passcode), 'sha256'), 'hex') OR v_gift.passcode_hash = trim(p_passcode) THEN
            -- Passcode matched
            NULL;
        ELSE
            RETURN jsonb_build_object(
                'status', 'passcode_invalid',
                'message', 'Incorrect passcode. Please try again.',
                'recipient_name', v_gift.recipient_name
            );
        END IF;
    END IF;

    -- Return safe sanitized payload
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

-- 7. SECURITY DEFINER RPC: record_gift_open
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
    WHERE lower(trim(public_slug)) = lower(trim(p_slug));

    RETURN FOUND;
END;
$$;

-- 8. SECURITY DEFINER RPC: submit_gift_reaction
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
    WHERE lower(trim(public_slug)) = lower(trim(p_slug)) AND COALESCE(is_public, true) = true;

    IF NOT FOUND THEN
        RETURN false;
    END IF;

    INSERT INTO public.gift_reactions (gift_id, reaction_type, message)
    VALUES (v_gift_id, trim(p_reaction), trim(p_message));

    RETURN true;
END;
$$;

-- Permissions
GRANT EXECUTE ON FUNCTION public.get_public_gift(TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_gift_open(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_gift_reaction(TEXT, TEXT, TEXT) TO anon, authenticated;
