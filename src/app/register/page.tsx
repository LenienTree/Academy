import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import { COURSE_LIST } from '@/lib/register/courses';
import { getAdminCourses, getAdminBatches } from '@/lib/data';
import { getTodayInIndia } from '@/lib/register/loadCourse';
import { getPricing } from '@/lib/pricingStore';
import { formatInr } from '@/lib/register/pricing';
import { CourseIllustration } from '@/components/register/CourseIllustration';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Choose your course. · Lenienttree Academy',
  description:
    'Live classes taught by founders and mentors. Pick a course, see what you will learn, then register for the next batch.',
};

export default async function CourseSelectionPage() {
  await connection();
  const [liveCourses, liveBatches, pricing] = await Promise.all([
    getAdminCourses(),
    getAdminBatches(),
    getPricing(),
  ]);
  const liveMap = new Map(liveCourses.map((c) => [c.slug, c]));

  const today = getTodayInIndia();
  const nextOpenBatch = liveBatches.find((b) => b.is_open && b.start_date >= today);
  const formattedNextStartDate = nextOpenBatch
    ? new Date(`${nextOpenBatch.start_date}T00:00:00Z`).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      })
    : null;
  const nextScheduleText = nextOpenBatch?.schedule_text || 'Classes 7:30 PM to 8:30 PM IST';

  const mergedCourses = COURSE_LIST.map((course) => {
    const live = liveMap.get(course.slug);
    return {
      ...course,
      title: live?.title || course.title,
      durationBadge: live?.duration_label || course.durationBadge,
      thumbnailUrl: live?.thumbnail_url || null,
    };
  });
  const enrollmentSteps = [
    {
      num: '01',
      text: 'Pick a course and read the syllabus.',
    },
    {
      num: '02',
      text: 'Register with your details and choose a batch.',
    },
    {
      num: '03',
      text: `Pay ${formatInr(pricing.preRegisterInr)} to pre-register, or pay in full.`,
    },
    {
      num: '04',
      text: 'Get your joining letter and receipt by email.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5EFE3] text-[#19181D] selection:bg-[#FE6500] selection:text-white">
      {/* Top Minimal Header */}
      <header className="border-b border-[#19181D]/15 bg-[#F5EFE3] sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <span className="w-8 h-8 bg-[#FE6500] text-white flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                <path d="M7 4v13h10v3H4V4h3zm7.5 1c2.5 0 4.5 2 4.5 4.5 0 2.1-1.4 3.9-3.4 4.4-.6-2.4-2.7-4.2-5.1-4.4C10.9 7 12.5 5 14.5 5z" />
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-lg tracking-tight text-[#19181D]">
                Lenienttree
              </span>
              <span className="font-sans text-[8px] font-semibold uppercase tracking-[0.26em] text-[#5D5B62] mt-0.5">
                ACADEMY
              </span>
            </span>
          </Link>

          <Link
            href="/#programs"
            className="text-[11px] font-sans font-semibold uppercase tracking-[0.14em] text-[#19181D] hover:text-[#FE6500] transition-colors"
          >
            ALL PROGRAMS
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pt-12 pb-20 md:pt-16">
        {/* Hero Title & Batch Strip */}
        <section className="max-w-3xl">
          <p className="text-[11px] font-sans font-semibold uppercase tracking-[0.18em] text-[#5D5B62]">
            LENIENTTREE ACADEMY &middot; LIVE COURSES
          </p>

          <h1 className="font-serif text-5xl sm:text-6xl md:text-[68px] leading-[0.98] tracking-tight text-[#19181D] mt-3">
            Choose your <span className="italic text-[#FE6500]">course.</span>
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#5D5B62] leading-relaxed mt-5 max-w-xl">
            Live classes taught by founders and mentors. Pick a course, see what you will learn,
            then register for the next batch.
          </p>

          {/* Batch Meta Strip with Orange Square Marker */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-7 text-xs sm:text-[13px] font-sans text-[#19181D]">
            <span className="inline-flex items-center gap-2.5">
              <span className="w-2 h-2 bg-[#FE6500] inline-block flex-none" />
              {formattedNextStartDate ? (
                <span>
                  Next batch starts <strong className="font-semibold">{formattedNextStartDate}</strong>
                </span>
              ) : (
                <span>Next batch dates coming soon</span>
              )}
            </span>
            <span className="text-[#5D5B62]">{nextScheduleText}</span>
            <span>
              Fee <strong className="font-semibold">{formatInr(pricing.courseInr)}</strong>, or{' '}
              {formatInr(pricing.preRegisterInr)} to pre-register
            </span>
          </div>
        </section>

        {/* Course Cards Grid */}
        <section className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-5 justify-items-center sm:justify-items-stretch">
          {mergedCourses.map((course) => (
            <article
              key={course.slug}
              className="group bg-[#F5EFE3] border border-[#19181D] flex flex-col justify-between transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#19181D] w-[84%] max-w-[280px] sm:w-full sm:max-w-none mx-auto sm:mx-0"
            >
              <div>
                {/* Top Custom Thumbnail or SVG Artwork */}
                <div className="border-b border-[#19181D] overflow-hidden [&>div]:h-[195px] sm:[&>div]:h-[165px] [&_svg]:scale-115 sm:[&_svg]:scale-100 [&_svg]:transition-transform">
                  {course.thumbnailUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={course.thumbnailUrl}
                      alt={course.title}
                      className="w-full h-[195px] sm:h-[165px] object-cover"
                    />
                  ) : (
                    <CourseIllustration variant={course.illustrationType} />
                  )}
                </div>

                {/* Card Copy */}
                <div className="p-5 pb-4">
                  <h2 className="font-serif text-[26px] leading-tight text-[#19181D]">
                    {course.title}
                  </h2>
                  <p className="font-sans text-[13px] text-[#5D5B62] leading-relaxed mt-2.5">
                    {course.shortDescription}
                  </p>
                </div>
              </div>

              {/* Tags + Actions */}
              <div className="px-5 pb-5 pt-2 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 border border-[#19181D]/45 text-[10px] font-mono uppercase tracking-wider text-[#19181D]">
                    {course.durationBadge}
                  </span>
                  <span className="px-2 py-0.5 border border-[#19181D]/45 text-[10px] font-mono uppercase tracking-wider text-[#19181D]">
                    {course.modeBadge}
                  </span>
                </div>

                <div className="grid gap-2.5">
                  <Link
                    className="btn"
                    href={`/register/course/${course.slug}/checkout`}
                    aria-label={`Register now for ${course.title}`}
                  >
                    Register now
                  </Link>
                  <Link
                    className="btn line"
                    href={`/register/course/${course.slug}`}
                    aria-label={`Learn more about ${course.title}`}
                  >
                    Learn more
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* Bottom 01–04 How Enrollment Works Strip */}
        <section className="mt-14 pt-8 border-t border-[#19181D]/20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {enrollmentSteps.map((s) => (
              <div key={s.num} className="space-y-1.5">
                <span className="block font-serif italic text-xl text-[#FE6500]">{s.num}</span>
                <p className="font-sans text-[13px] text-[#19181D] leading-snug">{s.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
