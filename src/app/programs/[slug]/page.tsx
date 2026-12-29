import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { PROGRAMS, TBA } from "@/data/academyData";
import { COURSES_DATA } from "@/lib/register/courses";
import { getPricing } from "@/lib/pricingStore";
import { formatInr } from "@/lib/register/pricing";
import { CourseScheduleOverview } from "@/components/common/CourseScheduleOverview";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = PROGRAMS.find((p) => p.key === slug);

  if (!program) {
    return {
      title: "Program Not Found | Lenienttree Academy",
    };
  }

  return {
    title: `${program.title} | Lenienttree Academy`,
    description: program.lead,
  };
}

export default async function ProgramPage({ params }: PageProps) {
  await connection();
  const { slug } = await params;
  const program = PROGRAMS.find((p) => p.key === slug);

  if (!program) {
    notFound();
  }

  const pricing = await getPricing();
  const facts =
    slug === "live-classes"
      ? [
          ...program.facts,
          {
            label: "Fee",
            value: `${formatInr(pricing.courseInr)}, or ${formatInr(pricing.preRegisterInr)} to pre-register`,
          },
        ]
      : program.facts;
  const isLiveClasses = slug === "live-classes" || slug === "full-stack-ai";
  // "Live classes" covers every course, so let the student pick one first.
  const registerHref =
    slug === "full-stack-ai" ? "/register/course/fullstack-ai/checkout" : "/register";
  const otherPrograms = PROGRAMS.filter((p) => p.key !== slug && p.key !== "full-stack-ai");

  return (
    <main id="view" className="outline-none">
      <div className="wrap">
        <Link className="back" href="/#programs">
          ← All programs
        </Link>

        {/* Hero */}
        <section className="vhero">
          <div>
            <p className="eyebrow flex items-center gap-2">
              <span>Lenienttree Academy · Program</span>
              {!isLiveClasses && (
                <span className="px-2 py-0.5 bg-[var(--ink)]/10 text-[var(--ink)] text-[10px] font-sans font-bold uppercase tracking-wider rounded">
                  Coming Soon
                </span>
              )}
            </p>
            <h1>{program.title}</h1>
            <p className="lede">{program.lead}</p>
            <div className="cta-row">
              {isLiveClasses ? (
                <>
                  <Link className="btn" href={registerHref}>
                    Register now
                  </Link>
                  <a className="btn line" href="#syllabus">
                    View Syllabus ↓
                  </a>
                </>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="btn opacity-50 cursor-not-allowed pointer-events-none select-none"
                >
                  Coming Soon
                </button>
              )}
              <Link className="btn line" href="/#programs">
                Other programs
              </Link>
            </div>
          </div>
          <div className="vimg" aria-hidden="true">
            {program.img ? (
              <Image
                src={program.img}
                alt={program.title}
                width={920}
                height={920}
                className="w-full h-full object-cover"
                priority
              />
            ) : (
              program.svgMarkup && (
                <div dangerouslySetInnerHTML={{ __html: program.svgMarkup }} />
              )
            )}
          </div>
        </section>

        {/* Program details facts */}
        <section className="vsec">
          <div className="vsec-grid">
            <div>
              <h2>Program details</h2>
              {program.courseImg && (
                <div className="mt-6 aspect-square max-w-[260px] overflow-hidden border border-[var(--ink)]">
                  <Image
                    src={program.courseImg}
                    alt="FullStack + AI Course Poster"
                    width={520}
                    height={520}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
            <dl className="facts">
              {facts.map((f, i) => (
                <div className="frow" key={i}>
                  <dt>{f.label}</dt>
                  <dd className={f.value === TBA ? "tba" : undefined}>
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Live Classes Full Curriculum & Schedule Overview */}
        {isLiveClasses && (
          <section className="vsec" id="syllabus">
            <CourseScheduleOverview course={COURSES_DATA["fullstack-ai"]} />
          </section>
        )}

        {/* Price */}
        {isLiveClasses && (
          <section className="vsec" id="price">
            <div className="vsec-grid items-center">
              <h2>One price, everything included.</h2>
              <div className="grid gap-5 justify-items-start">
                <p className="h2">{formatInr(pricing.courseInr)}</p>
                <ul className="grid gap-2 list-disc pl-5">
                  <li>All live sessions and mentor-reviewed labs</li>
                  <li>Weekly exams, minor project and 10-day team hackathon</li>
                  <li>Recognised Lenienttree Academy certification</li>
                </ul>
                <Link className="btn" href={registerHref}>
                  Register now
                </Link>
                <p className="text-sm text-[var(--ink60)]">
                  Or pay {formatInr(pricing.preRegisterInr)} to pre-register and the rest before classes begin.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Other programs cross-navigation */}
        <section className="vsec vend">
          <div className="plans-head">
            <p className="eyebrow">Keep exploring</p>
            <h2 className="h2">Other programs</h2>
          </div>
          <div className="others">
            {otherPrograms.map((other) => (
              <Link
                key={other.key}
                className="other"
                href={`/programs/${other.key}`}
              >
                <span>{other.title}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
