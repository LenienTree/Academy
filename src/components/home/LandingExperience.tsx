"use client";

import React from "react";
import { ModalProvider, useModal } from "@/context/ModalContext";
import { HeroSection } from "@/components/sections/HeroSection";
import { ValueBand } from "@/components/sections/ValueBand";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { StorySproutSection } from "@/components/sections/StorySproutSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { StateHeadsSection } from "@/components/sections/StateHeadsSection";
import { BeInTheRoomSection } from "@/components/sections/BeInTheRoomSection";
import { SpeakersJudgesSection } from "@/components/sections/SpeakersJudgesSection";
import { ProgramsSection } from "@/components/sections/ProgramsSection";
import type { Pricing } from "@/lib/register/pricing";
import { FaqSection } from "@/components/sections/FaqSection";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";
import { TestimonialModal } from "@/components/modals/TestimonialModal";
import { EventDetailModal } from "@/components/modals/EventDetailModal";

import type {
  SiteConfig,
  EventItem as DbEventItem,
  TestimonialItem as DbTestimonialItem,
  StateHeadItem as DbStateHeadItem,
  SpeakerItem as DbSpeakerItem,
  JudgeItem as DbJudgeItem,
  RoomMentorItem as DbRoomMentorItem,
} from "@/types/database";

export interface LandingExperienceProps {
  pricing: Pricing;
  siteConfig?: SiteConfig;
  events?: DbEventItem[];
  testimonials?: DbTestimonialItem[];
  stateHeads?: DbStateHeadItem[];
  speakers?: DbSpeakerItem[];
  judges?: DbJudgeItem[];
  roomMentors?: DbRoomMentorItem[];
  /** Rendered on the server, so the articles stay out of the browser code. */
  articlesSection?: React.ReactNode;
}

function ModalsHost() {
  const { activeModal, selectedTestimonial, selectedEvent, closeModal } =
    useModal();

  return (
    <>
      <TestimonialModal
        testimonial={activeModal === "TESTIMONIAL" ? selectedTestimonial : null}
        onClose={closeModal}
      />
      <EventDetailModal
        event={activeModal === "EVENT" ? selectedEvent : null}
        onClose={closeModal}
      />
    </>
  );
}

export function LandingExperience({
  pricing,
  siteConfig,
  events,
  testimonials,
  stateHeads,
  speakers,
  judges,
  roomMentors,
  articlesSection,
}: LandingExperienceProps) {
  return (
    <ModalProvider>
      <HeroSection siteConfig={siteConfig} />
      <ValueBand />
      <TestimonialsSection testimonials={testimonials} />
      <StorySproutSection />
      <EventsSection events={events} />
      <StateHeadsSection stateHeads={stateHeads} />
      <BeInTheRoomSection mentors={roomMentors} />
      <SpeakersJudgesSection speakers={speakers} judges={judges} />
      <ProgramsSection />
      <FaqSection pricing={pricing} />
      {articlesSection}
      <ClosingCtaSection />
      <ModalsHost />
    </ModalProvider>
  );
}

export default LandingExperience;
