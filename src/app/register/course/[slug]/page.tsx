import Script from 'next/script';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import { getAdminCourses } from '@/lib/data';
import { CourseEnrollmentWizard } from '@/components/register/CourseEnrollmentWizard';
import { COURSES_DATA, type CourseSlug } from '@/lib/register/courses';
import type { BatchItem, PaymentPlanKey, ProgramTierKey } from '@/types/database';

interface CoursePageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tier?: string; plan?: string }>;
}

export function generateStaticParams() {
  return [
    { slug: 'fullstack-ai' },
    { slug: 'vlsi' },
    { slug: 'ui-ux' },
    { slug: 'autocad' },
    { slug: 'cybersecurity' },
    { slug: 'live-classes' },
  ];
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { slug } = await params;
  const resolvedSlug = (slug === 'live-classes' ? 'fullstack-ai' : slug) as CourseSlug;
  const course = COURSES_DATA[resolvedSlug];

  if (!course) {
    return {
      title: 'Course Not Found | Lenienttree Academy',
    };
  }

  return {
    title: `${course.title} · Live Enrollment | Lenienttree Academy`,
    description: course.subtitle,
  };
}

export default async function CourseEnrollmentPage({ params, searchParams }: CoursePageProps) {
  await connection();
  const { slug } = await params;
  const query = await searchParams;

  const resolvedSlug = (slug === 'live-classes' ? 'fullstack-ai' : slug) as CourseSlug;
  const staticCourse = COURSES_DATA[resolvedSlug];

  if (!staticCourse) {
    redirect('/register');
  }

  const [supabase, liveCourses] = await Promise.all([
    createClient(),
    getAdminCourses(),
  ]);

  const liveMeta = liveCourses.find((c) => c.slug === staticCourse.slug);
  const course = {
    ...staticCourse,
    title: liveMeta?.title || staticCourse.title,
    durationBadge: liveMeta?.duration_label || staticCourse.durationBadge,
  };

  const { data: allBatches } = await supabase
    .from('batches')
    .select('*')
    .order('start_date', { ascending: true });

  const targetCourseId = liveMeta?.id || staticCourse.dbCourseId;
  const batches =
    (allBatches as BatchItem[])?.filter(
      (b) =>
        (b.is_open !== false && b.is_active !== false) &&
        (b.course_id
          ? b.course_id === targetCourseId
          : !b.course_slug || b.course_slug === course.slug || b.course_slug === 'live-classes')
    ) || [];

  const validTiers: ProgramTierKey[] = ['sprout', 'sapling', 'tree'];
  const initialTier: ProgramTierKey = validTiers.includes(query.tier as ProgramTierKey)
    ? (query.tier as ProgramTierKey)
    : 'sapling';

  const initialPlan: PaymentPlanKey =
    query.plan === 'installment' ? 'installment' : 'full';

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <CourseEnrollmentWizard
        course={course}
        thumbnailUrl={liveMeta?.thumbnail_url ?? null}
        initialTier={initialTier}
        initialPlan={initialPlan}
        batches={batches}
      />
    </>
  );
}
