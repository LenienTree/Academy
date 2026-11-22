"use client";

import React, { useState } from "react";
import Image from "next/image";
import { TESTIMONIALS, INSVG } from "@/data/academyData";
import { AvatarGraphic } from "@/components/common/ProceduralGraphics";
import { Marquee } from "@/components/ui/Marquee";
import { useModal } from "@/context/ModalContext";
import type { TestimonialItem as DbTestimonialItem } from "@/types/database";
import type { TestimonialItem } from "@/types/academy";

interface TestimonialsSectionProps {
  testimonials?: (DbTestimonialItem | TestimonialItem)[];
}

function TestimonialAvatar({
  src,
  name,
  seed,
}: {
  src?: string;
  name: string;
  seed: number;
}) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div className="w-full h-full aspect-square overflow-hidden bg-[#EBDBCD]">
        <AvatarGraphic
          seed={seed}
          className="w-full h-full aspect-square block [&>svg]:w-full [&>svg]:h-full [&>svg]:block"
        />
      </div>
    );
  }

  return (
    <div className="w-full h-full aspect-square overflow-hidden bg-[#EBDBCD] relative">
      <Image
        src={src}
        alt={name}
        fill
        sizes="(max-width: 640px) 220px, 240px"
        loading="lazy"
        unoptimized={src.startsWith("http")}
        onError={() => setHasError(true)}
        className="w-full h-full object-cover block"
      />
    </div>
  );
}

export function TestimonialsSection({
  testimonials,
}: TestimonialsSectionProps = {}) {
  const { openTestimonialModal } = useModal();

  const items: TestimonialItem[] =
    testimonials && testimonials.length > 0
      ? testimonials.map((t, idx) => {
          if ("role_course" in t) {
            return {
              id: t.id,
              name: t.name,
              course: t.role_course,
              role: t.role_course,
              college: t.college,
              q: t.quote,
              quote: t.quote,
              img: t.image_url || undefined,
              li: t.linkedin_url || undefined,
              stars: t.stars,
              avatarSeed: idx + 1,
            };
          }
          return {
            ...t,
            avatarSeed: t.avatarSeed || idx + 1,
          };
        })
      : TESTIMONIALS;

  return (
    <section className="sec" id="voices">
      <div className="wrap sec-head reveal">
        <p className="eyebrow">Testimonials</p>
        <h2 className="h2">What students say</h2>
        <p className="lede">Tap a face to read their words.</p>
      </div>

      <Marquee id="t-testi" duration={56}>
        {items.map((t, i) => {
          const isLongName = (t.name || "").length > 15;
          const isLongCollege = (t.college || "").length > 24;

          return (
            <div
              key={`testi-${t.id ?? i}`}
              className="tcard !w-[220px] sm:!w-[240px] flex-none flex flex-col justify-between cursor-pointer group"
              onClick={(e) => {
                if ((e.target as HTMLElement).closest(".inlink")) return;
                openTestimonialModal(t, e.currentTarget);
              }}
            >
              <button
                className="timg !w-full !aspect-square !h-auto overflow-hidden bg-[#EBDBCD] border border-[#19181D]/20 block relative group-hover:-translate-y-2 group-hover:-rotate-1 transition-transform duration-300"
                type="button"
                data-i={i}
                aria-label={`Read ${t.name}’s review`}
                onClick={(e) => {
                  e.stopPropagation();
                  openTestimonialModal(t, e.currentTarget);
                }}
              >
                <TestimonialAvatar
                  src={t.img}
                  name={t.name}
                  seed={t.avatarSeed || i + 1}
                />
                <span className="tread">Read</span>
              </button>

              <div className="tmeta flex justify-between items-start gap-2.5 mt-3 h-[68px] overflow-hidden">
                <div className="tinfo min-w-0 flex-1">
                  <span
                    className={`tname font-serif leading-tight text-[#19181D] truncate block ${
                      isLongName
                        ? "!text-[16px] sm:!text-[18px]"
                        : "!text-[19px] sm:!text-[22px]"
                    }`}
                    title={t.name}
                  >
                    {t.name}
                  </span>
                  <span
                    className="trole font-sans !text-[12px] text-[#5D5B62] truncate block mt-0.5"
                    title={t.course}
                  >
                    {t.course}
                  </span>
                  <span
                    className={`trole font-sans text-[#5D5B62] line-clamp-1 block mt-0.5 ${
                      isLongCollege
                        ? "!text-[10.5px] leading-tight"
                        : "!text-[12px] leading-tight"
                    }`}
                    title={t.college}
                  >
                    {t.college}
                  </span>
                </div>
                {t.li && (
                  <a
                    className="inlink flex-none mt-1"
                    href={t.li}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.name} on LinkedIn`}
                    dangerouslySetInnerHTML={{ __html: INSVG }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </Marquee>
    </section>
  );
}
