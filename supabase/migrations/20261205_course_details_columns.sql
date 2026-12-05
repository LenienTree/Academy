-- 1. Add thumbnail_url and slug columns to public.courses
ALTER TABLE public.courses
    ADD COLUMN IF NOT EXISTS slug TEXT,
    ADD COLUMN IF NOT EXISTS thumbnail_url TEXT;

-- 2. Backfill slug from program_slug for existing rows
UPDATE public.courses
SET slug = program_slug
WHERE slug IS NULL;

-- 3. Ensure all 5 live courses exist in public.courses
INSERT INTO public.courses (id, slug, program_slug, title, tier_badge, subtitle, duration_label, price_inr, is_available, sort_order)
VALUES
  ('live-fullstack-ai', 'fullstack-ai', 'fullstack-ai', 'FullStack + AI', '30 DAYS', 'Build a full stack app with React, Node.js, Express and Supabase, deployed live on AWS.', '30 DAYS', 8500, true, 1),
  ('live-vlsi', 'vlsi', 'vlsi', 'VLSI', 'LIVE COURSE', 'Live, practical training in VLSI, taught by the Lenienttree team.', '30 DAYS', 8500, true, 2),
  ('live-ui-ux', 'ui-ux', 'ui-ux', 'UI/UX', 'LIVE COURSE', 'Live, practical training in UI/UX design, taught by the Lenienttree team.', '30 DAYS', 8500, true, 3),
  ('live-autocad', 'autocad', 'autocad', 'AutoCAD', 'LIVE COURSE', 'Live, practical training in AutoCAD, taught by the Lenienttree team.', '30 DAYS', 8500, true, 4),
  ('live-cybersecurity', 'cybersecurity', 'cybersecurity', 'Cybersecurity & Web Security', 'LIVE COURSE', 'Live, practical training in network & web security, taught by the Lenienttree team.', '30 DAYS', 8500, true, 5)
ON CONFLICT (id) DO NOTHING;

-- 3b. Ensure default batches exist for each course (non-destructive)
INSERT INTO public.batches (id, course_id, name, start_date, schedule_text, total_seats, enrolled_seats, is_open)
VALUES
  ('batch-fullstack-dec-2026', 'live-fullstack-ai', 'December 2026 Live Cohort', '2026-12-09', 'Classes 7:30 PM to 8:30 PM IST', 40, 0, true),
  ('batch-vlsi-dec-2026', 'live-vlsi', 'December 2026 VLSI Cohort', '2026-12-09', 'Classes 7:30 PM to 8:30 PM IST', 35, 0, true),
  ('batch-uiux-dec-2026', 'live-ui-ux', 'December 2026 UI/UX Cohort', '2026-12-09', 'Classes 7:30 PM to 8:30 PM IST', 35, 0, true),
  ('batch-autocad-dec-2026', 'live-autocad', 'December 2026 AutoCAD Cohort', '2026-12-09', 'Classes 7:30 PM to 8:30 PM IST', 35, 0, true),
  ('batch-cyber-dec-2026', 'live-cybersecurity', 'December 2026 Security Cohort', '2026-12-09', 'Classes 7:30 PM to 8:30 PM IST', 35, 0, true)
ON CONFLICT (id) DO NOTHING;

-- 4. Reload schema cache
NOTIFY pgrst, 'reload schema';
