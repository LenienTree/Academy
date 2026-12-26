'use client';

import React, { useState } from 'react';
import type { CourseDefinition } from '@/lib/register/courses';

type SyllabusCourse = Pick<CourseDefinition, 'highlights' | 'stack' | 'stages'>;

/** Module-by-module syllabus. Everything starts closed so the page stays short. */
export function CourseScheduleOverview({ course }: { course: SyllabusCourse }) {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const toggleStage = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-12 items-start">
      <div className="grid gap-6 lg:sticky lg:top-24">
        <div className="grid gap-2">
          <p className="eyebrow">Syllabus</p>
          <h2 className="h2">How the course runs</h2>
        </div>

        <dl className="grid grid-cols-3 gap-2">
          {course.highlights.map((h) => (
            <div key={h.label} className="p-3 bg-[#EBDBCD] border border-[#19181D]/25">
              <dt className="text-[10px] uppercase tracking-wider text-[#5D5B62]">{h.label}</dt>
              <dd className="font-serif text-base leading-tight pt-1">{h.value}</dd>
            </div>
          ))}
        </dl>

        <ul className="flex flex-wrap gap-1.5" aria-label="Tools you will use">
          {course.stack.map((tool) => (
            <li key={tool} className="px-2.5 py-1 border border-[#19181D]/30 text-[11px] font-mono">
              {tool}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-3">
        {course.stages.map((stage) => {
          const isOpen = openIds.includes(stage.id);
          const panelId = `${stage.id}-panel`;

          return (
            <section key={stage.id} className="border border-[#19181D]">
              <h3>
                <button
                  type="button"
                  onClick={() => toggleStage(stage.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full p-4 sm:p-5 flex items-center gap-4 text-left cursor-pointer hover:bg-[#EBDBCD]/50 transition-colors"
                >
                  <span className="w-8 h-8 flex-none bg-[#FE6500] italic text-lg flex items-center justify-center">
                    {stage.stepNumber}
                  </span>
                  <span className="flex-1 grid gap-0.5">
                    <span className="text-xl sm:text-2xl leading-snug">{stage.title}</span>
                    <span className="font-sans text-xs text-[#5D5B62]">{stage.dayRangeLabel}</span>
                  </span>
                  <span className="font-sans text-xl w-5 text-center" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
              </h3>

              <div id={panelId} hidden={!isOpen} className="px-4 sm:px-5 pb-5">
                <ul className="grid gap-1.5 pb-4">
                  {stage.summaryPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm">
                      <span className="w-1.5 h-1.5 bg-[#FE6500] mt-[8px] flex-none" />
                      {point}
                    </li>
                  ))}
                </ul>

                <ol className="border-t border-[#19181D]/15 divide-y divide-[#19181D]/15">
                  {stage.days.map((d) => (
                    <li key={d.day} className="py-3 grid grid-cols-[3.25rem_1fr] gap-3">
                      <span className="font-mono text-xs text-[#5D5B62] pt-[3px]">{d.day}</span>
                      <div className="grid gap-0.5 text-[13px] leading-snug text-[#5D5B62]">
                        <span className="flex flex-wrap items-center gap-2 text-[15px] font-semibold text-[#19181D]">
                          {d.title}
                          {d.isExam && (
                            <span className="px-1.5 py-0.5 bg-[#FE6500] text-[10px] uppercase tracking-wider">
                              Weekly exam
                            </span>
                          )}
                        </span>
                        <span>{d.topics.join(' · ')}</span>
                        <span>
                          <b className="font-semibold text-[#19181D]">Lab:</b> {d.lab}
                        </span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
