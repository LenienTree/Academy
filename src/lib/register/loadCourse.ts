import 'server-only';
import { getAdminCourses } from '@/lib/data';
import { createClient } from '@/lib/supabase/server';
import { COURSES_DATA, type CourseDefinition, type CourseSlug } from '@/lib/register/courses';
import type { BatchItem } from '@/types/database';

export interface LoadedCourse extends CourseDefinition {
  courseId: string;
  thumbnailUrl: string | null;
}

/** The fixed syllabus, with the name, duration and thumbnail set in the admin panel. */
export async function loadCourse(slug: string): Promise<LoadedCourse | null> {
  const resolvedSlug = slug === 'live-classes' ? 'fullstack-ai' : slug;
  if (!Object.hasOwn(COURSES_DATA, resolvedSlug)) return null;

  const course = COURSES_DATA[resolvedSlug as CourseSlug];
  const live = (await getAdminCourses()).find((c) => c.slug === course.slug);
  return {
    ...course,
    title: live?.title || course.title,
    durationBadge: live?.duration_label || course.durationBadge,
    courseId: live?.id || course.dbCourseId,
    thumbnailUrl: live?.thumbnail_url ?? null,
  };
}

/** Today in India as YYYY-MM-DD, to compare with batch start dates. */
export function getTodayInIndia(): string {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
}

/** Batches a student can still join from the first class. */
export async function getOpenBatches(course: LoadedCourse): Promise<BatchItem[]> {
  const today = getTodayInIndia();
  const supabase = await createClient();
  const { data } = await supabase
    .from('batches')
    .select('*')
    .order('start_date', { ascending: true });

  return (data ?? []).filter(
    (b) =>
      b.is_open !== false &&
      b.is_active !== false &&
      b.start_date >= today &&
      (b.course_id
        ? b.course_id === course.courseId
        : !b.course_slug || b.course_slug === course.slug || b.course_slug === 'live-classes')
  );
}
