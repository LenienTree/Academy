'use server';

import { canEditSite, getSignedInEmail } from '@/lib/admin/access';
import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import type { SiteConfig, EventItem, TestimonialItem, StateHeadItem, SpeakerItem, JudgeItem, RoomCardItem, RoomMentorItem, AdminCourseConfigItem, AdminBatchConfigItem } from '@/types/database';

export async function publishAcademyContent(payload: {
  siteConfig: SiteConfig;
  events: EventItem[];
  testimonials: TestimonialItem[];
  stateHeads: StateHeadItem[];
  speakers: SpeakerItem[];
  judges: JudgeItem[];
  roomCards?: RoomCardItem[];
  roomMentors?: RoomMentorItem[];
  courses?: AdminCourseConfigItem[];
  batches?: AdminBatchConfigItem[];
}) {
  if (!canEditSite(await getSignedInEmail())) {
    return { success: false, error: 'This account is not allowed to publish.' };
  }

  const supabase = await createClient();

  // 1. Commit site_config
  const { error: configError } = await supabase
    .from('site_config')
    .upsert({
      id: 'main',
      eyebrow: payload.siteConfig.eyebrow,
      title: payload.siteConfig.title,
      sub_text: payload.siteConfig.sub_text,
      hero_video_url: payload.siteConfig.hero_video_url,
      hero_poster_url: payload.siteConfig.hero_poster_url,
      reg_url: payload.siteConfig.reg_url,
      updated_at: new Date().toISOString(),
    });

  if (configError) {
    return { success: false, error: `Config: ${configError.message}` };
  }

  // 2. Commit events (clean replace of published set)
  await supabase.from('events').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  if (payload.events.length > 0) {
    const formattedEvents = payload.events.map((e, idx) => ({
      title: e.title,
      venue: e.venue,
      date: e.date,
      about: e.about,
      image_url: e.image_url,
      sort_order: idx + 1,
      is_published: true,
    }));
    const { error: eventErr } = await supabase.from('events').insert(formattedEvents);
    if (eventErr) return { success: false, error: `Events: ${eventErr.message}` };
  }

  // 3. Commit testimonials
  await supabase.from('testimonials').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  if (payload.testimonials.length > 0) {
    const formattedTestis = payload.testimonials.map((t, idx) => ({
      name: t.name,
      role_course: t.role_course,
      college: t.college,
      quote: t.quote,
      image_url: t.image_url,
      linkedin_url: t.linkedin_url,
      stars: t.stars,
      sort_order: idx + 1,
      is_published: true,
    }));
    const { error: testiErr } = await supabase.from('testimonials').insert(formattedTestis);
    if (testiErr) return { success: false, error: `Testimonials: ${testiErr.message}` };
  }

  // 4. Commit state heads
  await supabase.from('state_heads').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  if (payload.stateHeads.length > 0) {
    const formattedHeads = payload.stateHeads.map((sh, idx) => ({
      name: sh.name,
      title: sh.title,
      state: sh.state,
      image_url: sh.image_url,
      sort_order: idx + 1,
    }));
    const { error: headsErr } = await supabase.from('state_heads').insert(formattedHeads);
    if (headsErr) return { success: false, error: `State Heads: ${headsErr.message}` };
  }

  // 5. Commit speakers
  await supabase.from('speakers').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  if (payload.speakers.length > 0) {
    const formattedSpeakers = payload.speakers.map((s, idx) => ({
      name: s.name,
      role_company: s.role_company,
      image_url: s.image_url,
      sort_order: idx + 1,
      is_published: true,
    }));
    const { error: speakersErr } = await supabase.from('speakers').insert(formattedSpeakers);
    if (speakersErr) return { success: false, error: `Speakers: ${speakersErr.message}` };
  }

  // 6. Commit judges
  await supabase.from('judges').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  if (payload.judges.length > 0) {
    const formattedJudges = payload.judges.map((j, idx) => ({
      name: j.name,
      role_company: j.role_company,
      image_url: j.image_url,
      sort_order: idx + 1,
      is_published: true,
    }));
    const { error: judgesErr } = await supabase.from('judges').insert(formattedJudges);
    if (judgesErr) return { success: false, error: `Judges: ${judgesErr.message}` };
  }

  // 7. Commit room_cards
  if (payload.roomCards && payload.roomCards.length > 0) {
    try {
      await supabase.from('room_cards').delete().neq('id', '00000000-0000-0000-0000-000000000000');
      const formattedCards = payload.roomCards.map((c, idx) => ({
        number: c.number || String(idx + 1).padStart(2, '0'),
        title: c.title,
        tagline: c.tagline || null,
        description: c.description,
        badge: c.badge || null,
        highlight_text: c.highlight_text || null,
        sort_order: idx + 1,
        is_published: true,
        updated_at: new Date().toISOString(),
      }));
      await supabase.from('room_cards').insert(formattedCards);
    } catch (cardErr) {
      console.error('Room cards insert error:', cardErr);
    }
  }

  // 7b. Commit room_mentors
  if (payload.roomMentors) {
    const { error: rmDelErr } = await supabase
      .from('room_mentors')
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000');
    if (rmDelErr) return { success: false, error: `Room Mentors Delete: ${rmDelErr.message}` };

    if (payload.roomMentors.length > 0) {
      const formattedMentors = payload.roomMentors.map((m, idx) => ({
        category: m.category,
        name: m.name,
        role: m.role,
        image_url: m.image_url || null,
        sort_order: idx + 1,
        is_published: m.is_published ?? true,
      }));
      const { error: rmInsErr } = await supabase.from('room_mentors').insert(formattedMentors);
      if (rmInsErr) return { success: false, error: `Room Mentors: ${rmInsErr.message}` };
    }
  }

  // 7c. Update public.courses metadata without deleting (preserves FK refs from registrations/batches)
  if (payload.courses && payload.courses.length > 0) {
    for (const course of payload.courses) {
      const { error: courseErr } = await supabase
        .from('courses')
        .update({
          title: course.title,
          duration_label: course.duration_label,
          thumbnail_url: course.thumbnail_url,
          updated_at: new Date().toISOString(),
        })
        .eq('id', course.id);
      if (courseErr) return { success: false, error: `Courses (${course.id}): ${courseErr.message}` };
    }
  }

  // 7d. Upsert Cohorts / Batches & Clean Up Removed Unused Batches
  if (payload.batches) {
    const keepIds = payload.batches.map((b) => b.id);
    if (keepIds.length > 0) {
      await supabase
        .from('batches')
        .delete()
        .not('id', 'in', `(${keepIds.map((id) => `"${id}"`).join(',')})`);
    }

    if (payload.batches.length > 0) {
      const formattedBatches = payload.batches.map((b) => ({
        id: b.id,
        course_id: b.course_id,
        name: b.name,
        start_date: b.start_date,
        end_date: b.end_date || null,
        schedule_text: b.schedule_text,
        total_seats: Number(b.total_seats) || 40,
        enrolled_seats: Number(b.enrolled_seats) || 0,
        is_open: Boolean(b.is_open),
        updated_at: new Date().toISOString(),
      }));

      const { error: batchErr } = await supabase
        .from('batches')
        .upsert(formattedBatches, { onConflict: 'id' });
      if (batchErr) return { success: false, error: `Batches: ${batchErr.message}` };
    }
  }

  // 8. Invalidate Next.js cache
  revalidatePath('/');
  revalidatePath('/admin');
  revalidatePath('/admin/room');
  revalidatePath('/admin/course-details');
  revalidatePath('/register');
  revalidatePath('/register/course/[slug]', 'page');

  return { success: true };
}
