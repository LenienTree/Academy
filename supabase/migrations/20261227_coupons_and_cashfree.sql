-- Coupons and Cashfree checkout.
-- Run once in Supabase > SQL Editor, just before deploying the matching code.
-- Safe to run again. No registration rows are changed or deleted.

BEGIN;

-- 1. Coupons. A coupon sets the final course price; it is not a discount amount.
CREATE TABLE IF NOT EXISTS public.coupons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code TEXT NOT NULL UNIQUE CHECK (code ~ '^[A-Z0-9-]{3,32}$'),
    final_price_inr INTEGER NOT NULL CHECK (final_price_inr >= 1000),
    max_uses INTEGER CHECK (max_uses > 0),
    expires_at TIMESTAMPTZ,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Columns the checkout writes that may not exist yet.
ALTER TABLE public.registrations
    ADD COLUMN IF NOT EXISTS course_slug TEXT,
    ADD COLUMN IF NOT EXISTS coupon_code TEXT,
    ADD COLUMN IF NOT EXISTS cashfree_order_id TEXT,
    ADD COLUMN IF NOT EXISTS paid_at TIMESTAMPTZ;

CREATE UNIQUE INDEX IF NOT EXISTS registrations_cashfree_order_id_key
    ON public.registrations (cashfree_order_id);

-- 3. Drop rules left over from the old tiers and payment statuses, which would
--    reject the new rows.
DO $$
DECLARE
    item RECORD;
BEGIN
    FOR item IN
        SELECT conname FROM pg_constraint
        WHERE conrelid = 'public.registrations'::regclass
          AND contype = 'c'
          AND pg_get_constraintdef(oid) ~ '\m(tier|payment_status|payment_plan|payment_mode)\M'
    LOOP
        EXECUTE format('ALTER TABLE public.registrations DROP CONSTRAINT %I', item.conname);
    END LOOP;

    -- Required columns that the new checkout does not fill in.
    FOR item IN
        SELECT column_name FROM information_schema.columns
        WHERE table_schema = 'public' AND table_name = 'registrations'
          AND is_nullable = 'NO' AND column_default IS NULL
          AND column_name NOT IN (
              'id', 'registration_code', 'course_slug', 'program_slug', 'course_id',
              'full_name', 'email', 'phone', 'college_or_company', 'applicant_role',
              'payment_plan', 'total_fee_inr', 'amount_inr', 'balance_due_inr',
              'payment_mode', 'payment_status', 'cashfree_order_id'
          )
    LOOP
        EXECUTE format('ALTER TABLE public.registrations ALTER COLUMN %I DROP NOT NULL', item.column_name);
    END LOOP;
END $$;

-- 4. How many paid registrations used each coupon.
CREATE OR REPLACE VIEW public.coupon_usage WITH (security_invoker = true) AS
    SELECT coupon_code, count(*)::int AS paid_count
    FROM public.registrations
    WHERE coupon_code IS NOT NULL AND payment_status = 'paid'
    GROUP BY coupon_code;

-- 5. Student details and coupons are reachable only through the website's server.
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;

DO $$
DECLARE
    item RECORD;
BEGIN
    FOR item IN
        SELECT policyname FROM pg_policies
        WHERE schemaname = 'public' AND tablename = 'registrations'
    LOOP
        EXECUTE format('DROP POLICY %I ON public.registrations', item.policyname);
    END LOOP;
END $$;

REVOKE ALL ON public.registrations, public.coupons, public.coupon_usage FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.registrations, public.coupons TO service_role;
GRANT SELECT ON public.coupon_usage TO service_role;

-- 6. New course price.
UPDATE public.courses
SET price_inr = 12500
WHERE slug IN ('fullstack-ai', 'vlsi', 'ui-ux', 'autocad', 'cybersecurity');

NOTIFY pgrst, 'reload schema';

COMMIT;
