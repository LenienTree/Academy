import { createClient } from '@/lib/supabase/server';
import { DEFAULT_PRICING } from '@/lib/register/pricing';
import type { SiteConfig, EventItem, TestimonialItem, StateHeadItem, SpeakerItem, JudgeItem, RoomCardItem, RoomMentorItem, AdminCourseConfigItem, AdminBatchConfigItem } from '@/types/database';

// Helper to guarantee media URLs work even if bucket is private
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function resolveMediaUrl(supabase: any, url: string | null | undefined): Promise<string | null> {
  if (!url) return null;
  if (!url.includes('/storage/v1/object/public/academy-media/')) return url;

  const path = url.split('/storage/v1/object/public/academy-media/')[1];
  if (!path) return url;

  try {
    const { data } = await supabase.storage.from('academy-media').createSignedUrl(path, 60 * 60 * 24 * 365);
    return data?.signedUrl || url;
  } catch {
    return url;
  }
}

const STATIC_FALLBACK_DATE = '2025-01-01T00:00:00.000Z';

export async function getSiteConfig(): Promise<SiteConfig> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('site_config')
    .select('*')
    .eq('id', 'main')
    .single();

  if (error || !data) {
    return {
      id: 'main',
      eyebrow: 'FullStack + AI · Live program',
      title: 'Learn it live. Build it real.',
      sub_text: 'Practical knowledge from founders and industry mentors. Seventeen days of theory, thirteen days of building.',
      hero_video_url: '/assets/hero.mp4',
      hero_poster_url: '/assets/hero-poster.jpg',
      reg_url: 'https://www.lenienttree.com/academy',
      updated_at: STATIC_FALLBACK_DATE,
    };
  }

  return {
    ...data,
    hero_video_url: (await resolveMediaUrl(supabase, data.hero_video_url)) || data.hero_video_url,
    hero_poster_url: (await resolveMediaUrl(supabase, data.hero_poster_url)) || data.hero_poster_url,
  };
}

export async function getEvents(): Promise<EventItem[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('is_published', true)
    .order('sort_order', { ascending: true });

  if (error || !data || data.length === 0) {
    return [
      {
        id: '1',
        title: 'Evoke',
        venue: 'To be added',
        date: 'To be added',
        about: 'Full event details will be added here.',
        image_url: '/assets/events/evoke.jpg',
        sort_order: 1,
        is_published: true,
        created_at: STATIC_FALLBACK_DATE,
      },
      {
        id: '2',
        title: 'Hack∞Finity',
        venue: 'SIMATS Engineering',
        date: 'To be added',
        about: 'An exclusive hackathon for agentic AI solution development, organised by the Department of Research & Innovation.',
        image_url: '/assets/events/hackinfinity.jpg',
        sort_order: 2,
        is_published: true,
        created_at: STATIC_FALLBACK_DATE,
      },
      {
        id: '3',
        title: 'Campus event',
        venue: 'To be added',
        date: 'To be added',
        about: 'The event name and full details will be added here.',
        image_url: '/assets/events/campus-event-1.jpg',
        sort_order: 3,
        is_published: true,
        created_at: STATIC_FALLBACK_DATE,
      },
      {
        id: '4',
        title: 'Govt. Engineering College, Thrissur',
        venue: 'Gloria Dopi Kumar Alumni Hall',
        date: 'To be added',
        about: 'Full event details will be added here.',
        image_url: '/assets/events/gec-thrissur.jpg',
        sort_order: 4,
        is_published: true,
        created_at: STATIC_FALLBACK_DATE,
      },
      {
        id: '5',
        title: 'Campus event',
        venue: 'To be added',
        date: 'To be added',
        about: 'The event name and full details will be added here.',
        image_url: '/assets/events/campus-event-2.jpg',
        sort_order: 5,
        is_published: true,
        created_at: STATIC_FALLBACK_DATE,
      },
    ];
  }

  const resolvedEvents = await Promise.all(
    data.map(async (e) => ({
      ...e,
      image_url: (await resolveMediaUrl(supabase, e.image_url)) || e.image_url,
    }))
  );
  return resolvedEvents;
}

export async function getTestimonials(): Promise<TestimonialItem[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .eq('is_published', true)
    .order('sort_order', { ascending: true });

  if (error || !data || data.length === 0) {
    return [
      {
        id: '1',
        name: 'Christina',
        role_course: 'FullStack+AI',
        college: 'CUSAT, College of Engineering, Ernakulam',
        quote: 'The program helped me better understand deployment and practical full-stack application workflows.',
        image_url: '/assets/christina.jpg',
        linkedin_url: 'https://www.linkedin.com/',
        stars: 5,
        sort_order: 1,
        is_published: true,
        created_at: STATIC_FALLBACK_DATE,
      },
      {
        id: '2',
        name: 'Name Surname',
        role_course: 'FullStack+AI',
        college: 'College Name',
        quote: 'Nobody asked which college I came from. They asked what I could show.',
        image_url: null,
        linkedin_url: null,
        stars: 5,
        sort_order: 2,
        is_published: true,
        created_at: STATIC_FALLBACK_DATE,
      },
    ];
  }

  const resolvedTestimonials = await Promise.all(
    data.map(async (t) => ({
      ...t,
      image_url: await resolveMediaUrl(supabase, t.image_url),
    }))
  );
  return resolvedTestimonials;
}

export async function getStateHeads(): Promise<StateHeadItem[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('state_heads')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error || !data || data.length === 0) {
    return [
      { id: '1', name: 'Samyak Bhangare', title: 'State Head', state: 'Maharashtra', image_url: '/assets/heads/01.webp', sort_order: 1, created_at: STATIC_FALLBACK_DATE },
      { id: '2', name: 'Pranjal Dey', title: 'Community Head', state: 'West Bengal', image_url: '/assets/heads/02.webp', sort_order: 2, created_at: STATIC_FALLBACK_DATE },
      { id: '3', name: 'Abhishek Singh', title: 'State Head', state: 'Chhattisgarh', image_url: '/assets/heads/03.webp', sort_order: 3, created_at: STATIC_FALLBACK_DATE },
      { id: '4', name: 'Dev Shukla', title: 'State Head', state: 'Uttar Pradesh', image_url: '/assets/heads/04.webp', sort_order: 4, created_at: STATIC_FALLBACK_DATE },
      { id: '5', name: 'Anjal N S', title: 'State Head', state: 'Tamil Nadu', image_url: '/assets/heads/05.webp', sort_order: 5, created_at: STATIC_FALLBACK_DATE },
      { id: '6', name: 'Mohammed Fayaz', title: 'State Head', state: 'Jammu & Kashmir', image_url: '/assets/heads/06.webp', sort_order: 6, created_at: STATIC_FALLBACK_DATE },
      { id: '7', name: 'Bhavyakumar Pandya', title: 'State Head', state: 'Gujarat', image_url: '/assets/heads/07.webp', sort_order: 7, created_at: STATIC_FALLBACK_DATE },
      { id: '8', name: 'Pusp', title: 'State Head', state: 'Bihar', image_url: '/assets/heads/08.webp', sort_order: 8, created_at: STATIC_FALLBACK_DATE },
      { id: '9', name: 'Meera Surendran', title: 'State Head', state: 'Kerala', image_url: '/assets/heads/09.webp', sort_order: 9, created_at: STATIC_FALLBACK_DATE },
      { id: '10', name: 'M. V. Reddy', title: 'State Head', state: 'Andhra Pradesh', image_url: '/assets/heads/10.webp', sort_order: 10, created_at: STATIC_FALLBACK_DATE },
      { id: '11', name: 'Anand Bobba', title: 'State Head', state: 'Telangana', image_url: '/assets/heads/12.webp', sort_order: 11, created_at: STATIC_FALLBACK_DATE },
    ];
  }

  const resolvedHeads = await Promise.all(
    data.map(async (h) => ({
      ...h,
      image_url: (await resolveMediaUrl(supabase, h.image_url)) || h.image_url,
    }))
  );
  return resolvedHeads;
}

export async function getSpeakers(): Promise<SpeakerItem[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('speakers')
    .select('*')
    .eq('is_published', true)
    .order('sort_order', { ascending: true });

  if (error || !data || data.length === 0) {
    return [
      { id: '1', name: 'Name Surname', role_company: 'Founder, Company', image_url: null, sort_order: 1, is_published: true, created_at: STATIC_FALLBACK_DATE },
      { id: '2', name: 'Name Surname', role_company: 'Business owner, Company', image_url: null, sort_order: 2, is_published: true, created_at: STATIC_FALLBACK_DATE },
      { id: '3', name: 'Name Surname', role_company: 'Industry mentor', image_url: null, sort_order: 3, is_published: true, created_at: STATIC_FALLBACK_DATE },
      { id: '4', name: 'Name Surname', role_company: 'Founder, Startup', image_url: null, sort_order: 4, is_published: true, created_at: STATIC_FALLBACK_DATE },
      { id: '5', name: 'Name Surname', role_company: 'Engineering lead', image_url: null, sort_order: 5, is_published: true, created_at: STATIC_FALLBACK_DATE },
      { id: '6', name: 'Name Surname', role_company: 'Founder, Company', image_url: null, sort_order: 6, is_published: true, created_at: STATIC_FALLBACK_DATE },
    ];
  }

  const resolvedSpeakers = await Promise.all(
    data.map(async (s) => ({
      ...s,
      image_url: (await resolveMediaUrl(supabase, s.image_url)) || s.image_url,
    }))
  );
  return resolvedSpeakers;
}

export async function getJudges(): Promise<JudgeItem[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('judges')
    .select('*')
    .eq('is_published', true)
    .order('sort_order', { ascending: true });

  if (error || !data || data.length === 0) {
    return [
      { id: '1', name: 'Name Surname', role_company: 'Hackathon judge, Founder', image_url: null, sort_order: 1, is_published: true, created_at: STATIC_FALLBACK_DATE },
      { id: '2', name: 'Name Surname', role_company: 'Industry expert', image_url: null, sort_order: 2, is_published: true, created_at: STATIC_FALLBACK_DATE },
      { id: '3', name: 'Name Surname', role_company: 'Professor, College', image_url: null, sort_order: 3, is_published: true, created_at: STATIC_FALLBACK_DATE },
      { id: '4', name: 'Name Surname', role_company: 'Investor, Venture firm', image_url: null, sort_order: 4, is_published: true, created_at: STATIC_FALLBACK_DATE },
      { id: '5', name: 'Name Surname', role_company: 'Engineering manager', image_url: null, sort_order: 5, is_published: true, created_at: STATIC_FALLBACK_DATE },
      { id: '6', name: 'Name Surname', role_company: 'Founder, Company', image_url: null, sort_order: 6, is_published: true, created_at: STATIC_FALLBACK_DATE },
    ];
  }

  const resolvedJudges = await Promise.all(
    data.map(async (j) => ({
      ...j,
      image_url: (await resolveMediaUrl(supabase, j.image_url)) || j.image_url,
    }))
  );
  return resolvedJudges;
}

export async function getRoomCards(): Promise<RoomCardItem[]> {
  try {
    const supabase = await createClient();

    // Check room_cards first, fallback to room_mentors if named differently
    const { data, error } = await supabase
      .from('room_cards')
      .select('*')
      .eq('is_published', true)
      .order('sort_order', { ascending: true });

    if (!error && data && data.length > 0) {
      return data as RoomCardItem[];
    }
  } catch (err) {
    console.warn('Could not fetch room items from Supabase, using defaults:', err);
  }

  // Safe fallback to default items
  return [
    {
      id: 'room-card-1',
      number: '01',
      title: 'Direct Access to Founders',
      tagline: 'Unfiltered insights',
      description: 'Sit across from founders who have built companies from zero to scale.',
      badge: 'Mentorship',
      highlight_text: 'Weekly AMA Sessions',
      sort_order: 1,
      is_published: true,
    },
    {
      id: 'room-card-2',
      number: '02',
      title: 'Live Code & Production Sprints',
      tagline: 'No sandbox toys',
      description: 'Ship production code under the supervision of senior engineers.',
      badge: 'Engineering',
      highlight_text: 'Zero Mockups',
      sort_order: 2,
      is_published: true,
    },
    {
      id: 'room-card-3',
      number: '03',
      title: 'Peer Accountability Pods',
      tagline: 'High density talent',
      description: 'Surround yourself with builders who move fast. Daily standups and code reviews.',
      badge: 'Network',
      highlight_text: 'Curated Cohort',
      sort_order: 3,
      is_published: true,
    },
    {
      id: 'room-card-4',
      number: '04',
      title: 'Demo Day & Investor Pitches',
      tagline: 'The arena',
      description: 'Present your completed product in front of founders and investors.',
      badge: 'Graduation',
      highlight_text: 'Live Showcase',
      sort_order: 4,
      is_published: true,
    },
  ];
}

export async function getRoomMentors(): Promise<RoomMentorItem[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('room_mentors')
      .select('*')
      .eq('is_published', true)
      .order('sort_order', { ascending: true });

    if (!error && data && data.length > 0) {
      const resolved = await Promise.all(
        (data as RoomMentorItem[]).map(async (m) => ({
          ...m,
          image_url: (await resolveMediaUrl(supabase, m.image_url)) || m.image_url,
        }))
      );
      return resolved;
    }
  } catch (err) {
    console.warn('Fallback to default room_mentors:', err);
  }

  return [
    {
      id: 'default-founder-1',
      category: 'Founders',
      name: 'Name Surname',
      role: 'Founder, SaaS company',
      image_url: null,
      sort_order: 1,
      is_published: true,
    },
    {
      id: 'default-academic-1',
      category: 'Academics',
      name: 'Academia',
      role: 'Conversation at Manipal Institute of Technology',
      image_url: '/assets/academia.jpg',
      sort_order: 1,
      is_published: true,
    },
    {
      id: 'default-tech-1',
      category: 'Tech',
      name: 'Name Surname',
      role: 'Senior engineer, product company',
      image_url: null,
      sort_order: 1,
      is_published: true,
    },
  ];
}

const DEFAULT_ADMIN_COURSES: AdminCourseConfigItem[] = [
  {
    id: 'live-fullstack-ai',
    slug: 'fullstack-ai',
    title: 'FullStack + AI',
    duration_label: '30 DAYS',
    thumbnail_url: null,
    subtitle: 'Build a full stack app with React, Node.js, Express and Supabase, deployed live on AWS.',
    price_inr: DEFAULT_PRICING.courseInr,
    is_available: true,
    sort_order: 1,
  },
  {
    id: 'live-vlsi',
    slug: 'vlsi',
    title: 'VLSI',
    duration_label: '30 DAYS',
    thumbnail_url: null,
    subtitle: 'Live, practical training in VLSI, taught by the Lenienttree team.',
    price_inr: DEFAULT_PRICING.courseInr,
    is_available: true,
    sort_order: 2,
  },
  {
    id: 'live-ui-ux',
    slug: 'ui-ux',
    title: 'UI/UX',
    duration_label: '30 DAYS',
    thumbnail_url: null,
    subtitle: 'Live, practical training in UI/UX design, taught by the Lenienttree team.',
    price_inr: DEFAULT_PRICING.courseInr,
    is_available: true,
    sort_order: 3,
  },
  {
    id: 'live-autocad',
    slug: 'autocad',
    title: 'AutoCAD',
    duration_label: '30 DAYS',
    thumbnail_url: null,
    subtitle: 'Live, practical training in AutoCAD, taught by the Lenienttree team.',
    price_inr: DEFAULT_PRICING.courseInr,
    is_available: true,
    sort_order: 4,
  },
  {
    id: 'live-cybersecurity',
    slug: 'cybersecurity',
    title: 'Cybersecurity & Web Security',
    duration_label: '30 DAYS',
    thumbnail_url: null,
    subtitle: 'Live, practical training in network & web security, taught by the Lenienttree team.',
    price_inr: DEFAULT_PRICING.courseInr,
    is_available: true,
    sort_order: 5,
  },
];

export async function getAdminCourses(): Promise<AdminCourseConfigItem[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('courses')
      .select('id, slug, program_slug, title, duration_label, thumbnail_url, subtitle, price_inr, is_available, sort_order')
      .eq('is_available', true)
      .order('sort_order', { ascending: true });

    if (!error && data && data.length > 0) {
      const resolved = await Promise.all(
        data.map(async (row) => ({
          id: row.id,
          slug: row.slug || row.program_slug || row.id,
          title: row.title,
          duration_label: row.duration_label,
          thumbnail_url: (await resolveMediaUrl(supabase, row.thumbnail_url)) || row.thumbnail_url || null,
          subtitle: row.subtitle ?? null,
          price_inr: row.price_inr,
          is_available: row.is_available,
          sort_order: row.sort_order,
        }))
      );
      return resolved;
    }
  } catch (err) {
    console.warn('Using default course metadata fallback:', err);
  }

  return DEFAULT_ADMIN_COURSES;
}

export async function getAdminBatches(): Promise<AdminBatchConfigItem[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('batches')
      .select('*')
      .order('start_date', { ascending: true });

    if (!error && data) {
      return data.map((b) => ({
        id: b.id,
        course_id: b.course_id || 'live-fullstack-ai',
        name: b.name || b.label || 'Upcoming Cohort',
        start_date: b.start_date || '2026-12-09',
        end_date: b.end_date ?? null,
        schedule_text: b.schedule_text || b.schedule || 'Classes 7:30 PM to 8:30 PM IST',
        total_seats: b.total_seats ?? b.seats_total ?? 40,
        enrolled_seats: b.enrolled_seats ?? 0,
        is_open: b.is_open ?? b.is_active ?? true,
      }));
    }
  } catch (err) {
    console.warn('Could not load batches:', err);
  }
  return [];
}

