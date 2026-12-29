import Link from 'next/link';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import type { Metadata } from 'next';
import { CheckoutForm } from '@/components/register/CheckoutForm';
import { acceptsCoupons } from '@/lib/coupons';
import { getPricing } from '@/lib/pricingStore';
import { getOpenBatches, loadCourse } from '@/lib/register/loadCourse';

export const metadata: Metadata = {
  title: 'Register | Lenienttree Academy',
  robots: { index: false },
};

export default async function CheckoutPage({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const course = await loadCourse((await params).slug);
  if (!course) redirect('/register');

  const batches = await getOpenBatches(course);

  return (
    <main className="max-w-6xl mx-auto px-6 pt-8 pb-20">
      <Link href="/register" className="back">
        ← All courses
      </Link>
      <div className="grid gap-2 pt-6 pb-8">
        <p className="eyebrow">Register</p>
        <h1 className="text-4xl md:text-5xl leading-none tracking-tight">{course.title}</h1>
      </div>
      <CheckoutForm
        courseSlug={course.slug}
        pricing={await getPricing()}
        acceptsCoupons={acceptsCoupons()}
        batches={batches.map((b) => ({
          id: b.id,
          name: b.name || b.label || 'Upcoming batch',
          startDate: b.start_date,
          schedule: b.schedule_text || b.schedule || '',
        }))}
      />
    </main>
  );
}
