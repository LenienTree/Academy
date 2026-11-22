-- Seed 5 Live Courses
INSERT INTO public.courses (id, program_slug, title, tier_badge, subtitle, duration_label, price_inr, original_price_inr, features, is_available, sort_order)
VALUES
  (
    'live-fullstack-ai',
    'fullstack-ai',
    'FullStack + AI',
    'Live Course',
    'Build a full stack app with React, Node.js, Express and Supabase, deployed live on AWS.',
    '30 Days',
    8500,
    11999,
    '["14 Days Live Training (1 hr/day)", "4-Day Minor Project + Live Review", "10-Day Team Hackathon (Up to ₹10,000 Stipend)", "Deployed Live on AWS"]'::jsonb,
    true,
    1
  ),
  (
    'live-vlsi',
    'vlsi',
    'VLSI Physical Design',
    'Live Course',
    'Fourteen live days from RTL synthesis to tape-out, then a minor project and 10-day team hackathon.',
    '30 Days',
    8500,
    11999,
    '["14 Days Live ASIC Physical Design", "Cadence & Synopsys Tool Flows", "4-Day Minor Project + 10-Day Hackathon", "Weekly Mentor-Marked Exams"]'::jsonb,
    true,
    2
  ),
  (
    'live-ui-ux',
    'ui-ux',
    'UI/UX Design & Figma',
    'Live Course',
    'Fourteen live days from a user problem to a portfolio case study, minor project, and team hackathon.',
    '30 Days',
    8500,
    11999,
    '["14 Days Live Figma & Product Design", "Research, Wireframes, Auto Layout & Prototypes", "Portfolio Case Study + 10-Day Hackathon", "Weekly Mentor-Marked Exams"]'::jsonb,
    true,
    3
  ),
  (
    'live-autocad',
    'autocad',
    'AutoCAD Professional',
    'Live Course',
    'Thirty days, all live. Core 2D drafting commands first, then a minor project and 10-day team hackathon.',
    '30 Days',
    8500,
    11999,
    '["15 Days Core 2D Commands & Shortcuts", "4-Day Floor Plan / Assembly Minor Project", "10-Day Multi-Sheet Portfolio Hackathon", "Print-Ready Scaled PDF Portfolio"]'::jsonb,
    true,
    4
  ),
  (
    'live-cybersecurity',
    'cybersecurity',
    'Cybersecurity & Web Security',
    'Live Course',
    'Fourteen live days of network and web security, then sixteen days of security projects and CTF.',
    '30 Days',
    8500,
    11999,
    '["14 Days Network & OWASP Web Security", "TryHackMe & PortSwigger Hands-On Labs", "8 Security Tool Projects + CTF Challenges", "Written Penetration Testing Report"]'::jsonb,
    true,
    5
  )
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  subtitle = EXCLUDED.subtitle,
  price_inr = EXCLUDED.price_inr,
  is_available = true;

-- Seed default cohorts for each course in public.batches
INSERT INTO public.batches (id, course_slug, label, start_date, schedule, seats_total, seats_remaining, is_active)
VALUES
  ('batch-fsai-01', 'fullstack-ai', 'Cohort 01 · FullStack + AI', 'Upcoming Cohort', '14 Days Live + 4-Day Project + 10-Day Hackathon', 40, 14, true),
  ('batch-vlsi-01', 'vlsi', 'Cohort 01 · VLSI Physical Design', 'Upcoming Cohort', '14 Days Live + 4-Day Project + 10-Day Hackathon', 40, 18, true),
  ('batch-uiux-01', 'ui-ux', 'Cohort 01 · UI/UX Design & Figma', 'Upcoming Cohort', '14 Days Live + 4-Day Project + 10-Day Hackathon', 40, 16, true),
  ('batch-acad-01', 'autocad', 'Cohort 01 · AutoCAD Professional', 'Upcoming Cohort', '15 Days Live + 4-Day Project + 10-Day Hackathon', 40, 20, true),
  ('batch-sec-01', 'cybersecurity', 'Cohort 01 · Cybersecurity & Web Security', 'Upcoming Cohort', '14 Days Live + 16-Day Projects & CTF', 40, 15, true)
ON CONFLICT (id) DO NOTHING;

NOTIFY pgrst, 'reload schema';
