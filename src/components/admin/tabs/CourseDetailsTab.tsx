'use client';

import React, { useState } from 'react';
import { useDraft } from '@/context/DraftContext';
import { MediaUploader } from '../MediaUploader';
import { CourseIllustration, type IllustrationVariant } from '@/components/register/CourseIllustration';
import type { AdminBatchConfigItem } from '@/types/database';

const SLUG_TO_ILLUSTRATION: Record<string, IllustrationVariant> = {
  'fullstack-ai': 'fullstack',
  vlsi: 'vlsi',
  'ui-ux': 'uiux',
  autocad: 'autocad',
  cybersecurity: 'cybersecurity',
};

export function CourseDetailsTab() {
  const { courses, batches, updateCourse, addBatch, updateBatch, removeBatch } = useDraft();
  const [selectedId, setSelectedId] = useState<string>(courses[0]?.id || 'live-fullstack-ai');

  const activeCourse = courses.find((c) => c.id === selectedId) || courses[0];

  if (!activeCourse) {
    return (
      <div className="p-6 border border-[#19181D]/20 bg-[#F5EFE3] text-sm font-sans text-[#5D5B62]">
        No courses found in database. Run Phase CD1 SQL migration to seed the courses table.
      </div>
    );
  }

  const courseBatches = batches.filter((b) => b.course_id === activeCourse.id);
  const fallbackVariant: IllustrationVariant =
    SLUG_TO_ILLUSTRATION[activeCourse.slug] || 'fullstack';

  const handleAddCohort = () => {
    const newCohort: AdminBatchConfigItem = {
      id: `batch-${activeCourse.slug}-${Date.now()}`,
      course_id: activeCourse.id,
      name: `New ${activeCourse.title} Cohort`,
      start_date: '2026-12-15',
      schedule_text: 'Classes 7:30 PM to 8:30 PM IST',
      total_seats: 40,
      enrolled_seats: 0,
      is_open: true,
    };
    addBatch(newCohort);
  };

  return (
    <div className="space-y-8">
      <div>
        <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#FE6500] font-semibold">
          Course Catalog Management
        </span>
        <h2 className="font-serif text-2xl text-[#19181D] mt-0.5">Course Details & Cohorts</h2>
        <p className="text-xs text-[#5D5B62] font-sans mt-1">
          Configure the Course Name, Duration badge, Thumbnail image, and active Cohorts shown on the registration catalog. Course syllabi remain locked to their approved PDF curriculum.
        </p>
      </div>

      {/* Course Switcher Pills */}
      <div className="flex flex-wrap gap-2 pb-3 border-b border-[#19181D]/15">
        {courses.map((course) => {
          const isSelected = course.id === activeCourse.id;
          return (
            <button
              key={course.id}
              type="button"
              onClick={() => setSelectedId(course.id)}
              className={`px-3 py-1.5 text-xs font-sans font-semibold border transition-all ${
                isSelected
                  ? 'bg-[#19181D] text-[#F5EFE3] border-[#19181D] shadow-[2px_2px_0px_#FE6500]'
                  : 'bg-[#F5EFE3] text-[#19181D] border-[#19181D]/30 hover:border-[#19181D]'
              }`}
            >
              {course.title}
            </button>
          );
        })}
      </div>

      {/* ================= PART 1: COURSE IDENTITY & THUMBNAIL ================= */}
      <div className="bg-[#F5EFE3] border border-[#19181D]/25 p-5 space-y-5">
        <div className="flex items-center justify-between border-b border-[#19181D]/10 pb-3">
          <div>
            <span className="text-[10px] font-mono uppercase text-[#5D5B62] block">
              Route Slug: /register/course/{activeCourse.slug}
            </span>
            <h3 className="font-serif text-xl text-[#19181D]">{activeCourse.title}</h3>
          </div>
          <span className="px-2 py-0.5 bg-[#EBDBCD] border border-[#19181D]/30 text-[10px] font-mono uppercase">
            Syllabus Locked ✓
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-sans font-semibold uppercase tracking-wider text-[#19181D]">
              Course Name
            </label>
            <input
              type="text"
              value={activeCourse.title}
              onChange={(e) => updateCourse(activeCourse.id, { title: e.target.value })}
              placeholder="e.g. FullStack + AI"
              className="w-full px-3 py-2 bg-white border border-[#19181D] text-sm font-sans outline-none focus:border-[#FE6500]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-sans font-semibold uppercase tracking-wider text-[#19181D]">
              Course Duration
            </label>
            <input
              type="text"
              value={activeCourse.duration_label}
              onChange={(e) => updateCourse(activeCourse.id, { duration_label: e.target.value })}
              placeholder="e.g. 30 DAYS"
              className="w-full px-3 py-2 bg-white border border-[#19181D] text-sm font-sans outline-none focus:border-[#FE6500]"
            />
          </div>
        </div>

        {/* Thumbnail Uploader */}
        <div className="space-y-3 pt-1">
          <div className="flex items-center justify-between">
            <label className="text-xs font-sans font-semibold uppercase tracking-wider text-[#19181D]">
              Course Card Thumbnail
            </label>
            {activeCourse.thumbnail_url && (
              <button
                type="button"
                onClick={() => updateCourse(activeCourse.id, { thumbnail_url: null })}
                className="text-[11px] font-sans font-semibold text-red-600 hover:underline"
              >
                Reset to Default Artwork
              </button>
            )}
          </div>

          <MediaUploader
            label="Upload Custom Thumbnail (leave blank for default geometric illustration)"
            accept="image/*"
            folder="courses"
            currentUrl={activeCourse.thumbnail_url || undefined}
            onUploadComplete={(url) => updateCourse(activeCourse.id, { thumbnail_url: url })}
          />
        </div>

        {/* Mini Live Card Preview */}
        <div className="pt-4 border-t border-[#19181D]/15">
          <span className="block text-[10px] font-mono uppercase tracking-widest text-[#5D5B62] mb-2">
            Card Appearance Preview
          </span>
          <div className="max-w-[260px] bg-[#F5EFE3] border border-[#19181D] shadow-[4px_4px_0px_#19181D]">
            <div className="border-b border-[#19181D] h-[150px] overflow-hidden">
              {activeCourse.thumbnail_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activeCourse.thumbnail_url}
                  alt={activeCourse.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <CourseIllustration variant={fallbackVariant} />
              )}
            </div>
            <div className="p-4 space-y-2">
              <h4 className="font-serif text-xl text-[#19181D] leading-tight">
                {activeCourse.title || 'Untitled Course'}
              </h4>
              <div className="flex items-center gap-1.5 pt-1">
                <span className="px-2 py-0.5 border border-[#19181D]/45 text-[10px] font-mono uppercase">
                  {activeCourse.duration_label || '30 DAYS'}
                </span>
                <span className="px-2 py-0.5 border border-[#19181D]/45 text-[10px] font-mono uppercase">
                  ONLINE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= PART 2: COHORT / BATCH MANAGEMENT ================= */}
      <div className="bg-[#F5EFE3] border border-[#19181D]/25 p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[#19181D]/10 pb-3">
          <div>
            <h3 className="font-serif text-xl text-[#19181D]">
              Cohorts & Batch Dates ({courseBatches.length})
            </h3>
            <p className="text-[11px] font-sans text-[#5D5B62]">
              Manage upcoming batch dates, class timings, and seat capacity for {activeCourse.title}.
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddCohort}
            className="px-3 py-1.5 bg-[#FE6500] text-[#19181D] font-sans font-semibold text-xs border border-[#19181D] shadow-[2px_2px_0px_#19181D] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-transform"
          >
            + Add Cohort
          </button>
        </div>

        {courseBatches.length === 0 ? (
          <div className="p-6 text-center border border-dashed border-[#19181D]/30 text-xs font-sans text-[#5D5B62]">
            No cohorts configured for {activeCourse.title}. Click &quot;+ Add Cohort&quot; to schedule one.
          </div>
        ) : (
          <div className="space-y-4">
            {courseBatches.map((batch) => (
              <div
                key={batch.id}
                className="p-4 bg-[#EBDBCD]/65 border border-[#19181D]/30 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <label className="inline-flex items-center gap-2 text-xs font-sans font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={batch.is_open}
                      onChange={(e) => updateBatch(batch.id, { is_open: e.target.checked })}
                      className="accent-[#FE6500] w-4 h-4"
                    />
                    <span>{batch.is_open ? 'Enrollment Open' : 'Cohort Closed'}</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => {
                      if (confirm(`Remove cohort "${batch.name}"?`)) {
                        removeBatch(batch.id);
                      }
                    }}
                    className="text-xs font-sans text-red-600 hover:underline"
                  >
                    Delete Cohort
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-sans font-semibold uppercase text-[#19181D]">
                      Cohort Name
                    </label>
                    <input
                      type="text"
                      value={batch.name}
                      onChange={(e) => updateBatch(batch.id, { name: e.target.value })}
                      placeholder="e.g. December 2026 Cohort"
                      className="px-3 py-1.5 bg-white border border-[#19181D] text-xs font-sans outline-none focus:border-[#FE6500]"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-sans font-semibold uppercase text-[#19181D]">
                      Start Date
                    </label>
                    <input
                      type="date"
                      value={batch.start_date}
                      onChange={(e) => updateBatch(batch.id, { start_date: e.target.value })}
                      className="px-3 py-1.5 bg-white border border-[#19181D] text-xs font-mono outline-none focus:border-[#FE6500]"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-sans font-semibold uppercase text-[#19181D]">
                      Schedule / Timings
                    </label>
                    <input
                      type="text"
                      value={batch.schedule_text}
                      onChange={(e) => updateBatch(batch.id, { schedule_text: e.target.value })}
                      placeholder="e.g. Classes 7:30 PM to 8:30 PM IST"
                      className="px-3 py-1.5 bg-white border border-[#19181D] text-xs font-sans outline-none focus:border-[#FE6500]"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-sans font-semibold uppercase text-[#19181D]">
                      Total Seats
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={batch.total_seats}
                      onChange={(e) =>
                        updateBatch(batch.id, { total_seats: parseInt(e.target.value, 10) || 40 })
                      }
                      className="px-3 py-1.5 bg-white border border-[#19181D] text-xs font-mono outline-none focus:border-[#FE6500]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
