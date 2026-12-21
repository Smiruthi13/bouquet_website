-- ==============================================================================
-- PETAL & CRUMB — ADDITIVE MIGRATION: SECURE PUBLIC GIFT RPC (BOUQUET & DESSERT)
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Ensure gift_type supports bouquet & dessert (preserves existing constraint if rows exist)
DO $$
DECLARE
    v_constraint_name TEXT;
BEGIN
    SELECT con.conname INTO v_constraint_name
    FROM pg_constraint con
    JOIN pg_class rel ON rel.oid = con.conrelid
    JOIN pg_namespace nsp ON nsp.oid = rel.relnamespace
    WHERE nsp.nspname = 'public'
      AND rel.relname = 'gifts'
      AND con.contype = 'c'
      AND pg_get_constraintdef(con.oid) ILIKE '%gift_type%';

    IF v_constraint_name IS NOT NULL AND NOT EXISTS (
        SELECT 1 FROM public.gifts WHERE gift_type NOT IN ('bouquet', 'dessert')
    ) THEN
        EXECUTE format('ALTER TABLE public.gifts DROP CONSTRAINT %I', v_constraint_name);
        ALTER TABLE public.gifts
            ADD CONSTRAINT gifts_gift_type_check
            CHECK (gift_type IN ('bouquet', 'dessert'));
    END IF;
END $$;

-- 2. Server-side cryptographically random URL-safe slug helper
CREATE OR REPLACE FUNCTION public.generate_gift_slug(p_length INT DEFAULT 12)
RETURNS TEXT
LANGUAGE plpgsql
AS $$
DECLARE
    v_alphabet TEXT := '23456789abcdefghjkmnpqrstuvwxyz';
    v_bytes BYTEA := gen_random_bytes(GREATEST(p_length, 12));
    v_slug TEXT := '';
    v_i INT;
BEGIN
    FOR v_i IN 0..(GREATEST(p_length, 12) - 1) LOOP
        v_slug := v_slug || substr(v_alphabet, (get_byte(v_bytes, v_i) % length(v_alphabet)) + 1, 1);
    END LOOP;
    RETURN v_slug;
END;
$$;

-- 3. SECURITY DEFINER RPC: create_public_gift
-- Fixes PostgREST INSERT...RETURNING RLS error for anonymous guest creators without exposing broad SELECT on public.gifts
CREATE OR REPLACE FUNCTION public.create_public_gift(
    p_gift_type TEXT,
    p_recipient_name TEXT,
    p_sender_name TEXT,
    p_occasion TEXT,
    p_configuration JSONB,
    p_is_public BOOLEAN DEFAULT true,
    p_reveal_at TIMESTAMPTZ DEFAULT NULL,
    p_expires_at TIMESTAMPTZ DEFAULT NULL,
    p_passcode_hash TEXT DEFAULT NULL,
    p_thumbnail_path TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_slug TEXT;
    v_gift public.gifts%ROWTYPE;
    v_total_flowers INT;
BEGIN
    IF p_gift_type NOT IN ('bouquet', 'dessert') THEN
        RAISE EXCEPTION 'Invalid gift_type: %', p_gift_type;
    END IF;

    IF p_gift_type = 'bouquet' THEN
        v_total_flowers := COALESCE((p_configuration->>'totalFlowers')::INT, 0);
        IF v_total_flowers < 1 OR v_total_flowers > 12 THEN
            RAISE EXCEPTION 'Bouquets must contain between 1 and 12 flower stems';
        END IF;
    END IF;

    -- Guarantee unique cryptographically random slug
    LOOP
        v_slug := public.generate_gift_slug(12);
        EXIT WHEN NOT EXISTS (SELECT 1 FROM public.gifts WHERE public_slug = v_slug);
    END LOOP;

    INSERT INTO public.gifts (
        creator_id,
        gift_type,
        recipient_name,
        sender_name,
        occasion,
        configuration,
        public_slug,
        is_public,
        reveal_at,
        expires_at,
        passcode_hash,
        thumbnail_path
    )
    VALUES (
        auth.uid(),
        p_gift_type,
        left(COALESCE(NULLIF(trim(p_recipient_name), ''), 'Someone Special'), 120),
        left(COALESCE(trim(p_sender_name), ''), 120),
        left(COALESCE(NULLIF(trim(p_occasion), ''), 'Just Because'), 80),
        p_configuration,
        v_slug,
        COALESCE(p_is_public, true),
        p_reveal_at,
        p_expires_at,
        p_passcode_hash,
        p_thumbnail_path
    )
    RETURNING * INTO v_gift;

    RETURN jsonb_build_object(
        'id', v_gift.id,
        'creator_id', v_gift.creator_id,
        'gift_type', v_gift.gift_type,
        'recipient_name', v_gift.recipient_name,
        'sender_name', v_gift.sender_name,
        'occasion', v_gift.occasion,
        'configuration', v_gift.configuration,
        'public_slug', v_gift.public_slug,
        'is_public', v_gift.is_public,
        'reveal_at', v_gift.reveal_at,
        'expires_at', v_gift.expires_at,
        'created_at', v_gift.created_at,
        'updated_at', v_gift.updated_at
    );
END;
$$;

GRANT EXECUTE ON FUNCTION public.create_public_gift(TEXT, TEXT, TEXT, TEXT, JSONB, BOOLEAN, TIMESTAMPTZ, TIMESTAMPTZ, TEXT, TEXT) TO anon, authenticated;
