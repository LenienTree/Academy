-- 1. Create or verify public.room_mentors table
CREATE TABLE IF NOT EXISTS public.room_mentors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL CHECK (category IN ('Founders', 'Academics', 'Tech')),
  name TEXT NOT NULL,           -- Card Title (e.g. 'Academia', 'Founder Name')
  role TEXT NOT NULL,           -- Card Subtitle (e.g. 'Conversation at Manipal Institute of Technology')
  image_url TEXT,               -- Optional uploaded photo; falls back to brand SVG avatar if null
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 2. Enable RLS & Policies
ALTER TABLE public.room_mentors ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read room mentors" ON public.room_mentors;
CREATE POLICY "Public read room mentors"
  ON public.room_mentors FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Admins manage room mentors" ON public.room_mentors;
CREATE POLICY "Admins manage room mentors"
  ON public.room_mentors FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 3. Seed authentic default items matching index_2.html (only if table is empty)
INSERT INTO public.room_mentors (category, name, role, image_url, sort_order, is_published)
SELECT * FROM (
  VALUES
    ('Founders', 'Name Surname', 'Founder, SaaS company', NULL, 1, true),
    ('Academics', 'Academia', 'Conversation at Manipal Institute of Technology', '/assets/academia.jpg', 1, true),
    ('Tech', 'Name Surname', 'Senior engineer, product company', NULL, 1, true)
) AS seed(category, name, role, image_url, sort_order, is_published)
WHERE NOT EXISTS (SELECT 1 FROM public.room_mentors LIMIT 1);

NOTIFY pgrst, 'reload schema';
