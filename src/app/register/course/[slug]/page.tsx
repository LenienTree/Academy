import Link from 'next/link';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import type { Metadata } from 'next';
import { CourseIllustration } from '@/components/register/CourseIllustration';
import { CourseScheduleOverview } from '@/components/common/CourseScheduleOverview';
import { loadCourse } from '@/lib/register/loadCourse';
import { getPricing } from '@/lib/pricingStore';
import { formatInr } from '@/lib/register/pricing';

interface CoursePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const course = await loadCourse((await params).slug);
  if (!course) return { title: 'Course Not Found | Lenienttree Academy' };
  return {
    title: `${course.title} Syllabus | Lenienttree Academy`,
    description: course.subtitle,
  };
}

export default async function CourseSyllabusPage({ params }: CoursePageProps) {
  await connection();
  const course = await loadCourse((await params).slug);
  if (!course) redirect('/register');

  const pricing = await getPricing();
  const checkoutHref = `/register/course/${course.slug}/checkout`;
  const price = (
    <span className="text-sm text-[#5D5B62]">
      <strong className="text-[#19181D]">{formatInr(pricing.courseInr)}</strong>, or{' '}
      {formatInr(pricing.preRegisterInr)} to pre-register
    </span>
  );

  return (
    <main className="max-w-6xl mx-auto px-6 pt-8 pb-20">
      <Link href="/register" className="back">
        ← All courses
      </Link>

      <section className="grid gap-8 md:grid-cols-[1.3fr_0.7fr] md:items-center pt-6 pb-12">
        <div className="grid gap-5 justify-items-start">
          <p className="eyebrow">
            {course.durationBadge} · {course.modeBadge}
          </p>
          <h1 className="text-5xl md:text-6xl leading-none tracking-tight">{course.title}</h1>
          <p className="lede">{course.subtitle}</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link className="btn" href={checkoutHref}>
              Register now
            </Link>
            {price}
          </div>
        </div>
        <div className="hidden md:block border border-[#19181D] overflow-hidden">
          {course.thumbnailUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={course.thumbnailUrl} alt="" className="block w-full h-56 object-cover" />
          ) : (
            <CourseIllustration variant={course.illustrationType} />
          )}
        </div>
      </section>

      <CourseScheduleOverview course={course} />

      <section className="flex flex-wrap items-center justify-between gap-5 mt-12 p-6 bg-[#EBDBCD] border border-[#19181D]">
        <div className="grid gap-1">
          <h2 className="text-3xl leading-tight">Ready to join?</h2>
          {price}
        </div>
        <Link className="btn" href={checkoutHref}>
          Register now
        </Link>
      </section>
    </main>
  );
}
