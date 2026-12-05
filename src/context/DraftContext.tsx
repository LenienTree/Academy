'use client';

import React, { createContext, useContext, useState, useTransition } from 'react';
import type { SiteConfig, EventItem, TestimonialItem, StateHeadItem, SpeakerItem, JudgeItem, RoomCardItem, RoomMentorItem, AdminCourseConfigItem, AdminBatchConfigItem } from '@/types/database';

export type PublishStatus = 'idle' | 'saving' | 'purging_cache' | 'success' | 'error';

export interface DraftContextType {
  siteConfig: SiteConfig;
  events: EventItem[];
  testimonials: TestimonialItem[];
  stateHeads: StateHeadItem[];
  speakers: SpeakerItem[];
  judges: JudgeItem[];
  roomCards: RoomCardItem[];
  roomMentors: RoomMentorItem[];
  courses: AdminCourseConfigItem[];
  batches: AdminBatchConfigItem[];
  
  updateSiteConfig: (updates: Partial<SiteConfig>) => void;
  updateEvent: (id: string, updates: Partial<EventItem>) => void;
  addEvent: (event: EventItem) => void;
  removeEvent: (id: string) => void;
  updateTestimonial: (id: string, updates: Partial<TestimonialItem>) => void;
  addTestimonial: (testimonial: TestimonialItem) => void;
  removeTestimonial: (id: string) => void;
  updateStateHead: (id: string, updates: Partial<StateHeadItem>) => void;
  updateSpeaker: (id: string, updates: Partial<SpeakerItem>) => void;
  addSpeaker: (speaker: SpeakerItem) => void;
  removeSpeaker: (id: string) => void;
  updateJudge: (id: string, updates: Partial<JudgeItem>) => void;
  addJudge: (judge: JudgeItem) => void;
  removeJudge: (id: string) => void;
  updateRoomCard: (id: string, updates: Partial<RoomCardItem>) => void;
  addRoomCard: (card: RoomCardItem) => void;
  removeRoomCard: (id: string) => void;
  updateRoomMentor: (id: string, updates: Partial<RoomMentorItem>) => void;
  addRoomMentor: (mentor: RoomMentorItem) => void;
  removeRoomMentor: (id: string) => void;
  updateCourse: (id: string, updates: Partial<AdminCourseConfigItem>) => void;
  addBatch: (batch: AdminBatchConfigItem) => void;
  updateBatch: (id: string, updates: Partial<AdminBatchConfigItem>) => void;
  removeBatch: (id: string) => void;

  isDirty: boolean;
  activeTab: 'hero' | 'events' | 'testimonials' | 'stateHeads' | 'speakersJudges' | 'room';
  setActiveTab: (tab: 'hero' | 'events' | 'testimonials' | 'stateHeads' | 'speakersJudges' | 'room') => void;
  viewportMode: 'desktop' | 'tablet' | 'mobile';
  setViewportMode: (mode: 'desktop' | 'tablet' | 'mobile') => void;
  
  discardDraft: () => void;
  isPublishing: boolean;
  publishStatus: PublishStatus;
  publishErrorMsg: string | null;
  publishLive: () => Promise<void>;
  resetPublishStatus: () => void;
}

const DraftContext = createContext<DraftContextType | null>(null);

interface DraftProviderProps {
  initialConfig: SiteConfig;
  initialEvents: EventItem[];
  initialTestimonials: TestimonialItem[];
  initialStateHeads: StateHeadItem[];
  initialSpeakers?: SpeakerItem[];
  initialJudges?: JudgeItem[];
  initialRoomCards?: RoomCardItem[];
  initialRoomMentors?: RoomMentorItem[];
  initialCourses?: AdminCourseConfigItem[];
  initialBatches?: AdminBatchConfigItem[];
  children: React.ReactNode;
  onPublish: (data: {
    siteConfig: SiteConfig;
    events: EventItem[];
    testimonials: TestimonialItem[];
    stateHeads: StateHeadItem[];
    speakers: SpeakerItem[];
    judges: JudgeItem[];
    roomCards: RoomCardItem[];
    roomMentors: RoomMentorItem[];
    courses: AdminCourseConfigItem[];
    batches: AdminBatchConfigItem[];
  }) => Promise<{ success: boolean; error?: string }>;
}

export function DraftProvider({
  initialConfig,
  initialEvents,
  initialTestimonials,
  initialStateHeads,
  initialSpeakers = [],
  initialJudges = [],
  initialRoomCards = [],
  initialRoomMentors = [],
  initialCourses = [],
  initialBatches = [],
  children,
  onPublish,
}: DraftProviderProps) {
  const [baseline] = useState({
    siteConfig: initialConfig,
    events: initialEvents,
    testimonials: initialTestimonials,
    stateHeads: initialStateHeads,
    speakers: initialSpeakers,
    judges: initialJudges,
    roomCards: initialRoomCards,
    roomMentors: initialRoomMentors,
    courses: initialCourses,
    batches: initialBatches,
  });

  const [siteConfig, setSiteConfig] = useState<SiteConfig>(initialConfig);
  const [events, setEvents] = useState<EventItem[]>(initialEvents);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(initialTestimonials);
  const [stateHeads, setStateHeads] = useState<StateHeadItem[]>(initialStateHeads);
  const [speakers, setSpeakers] = useState<SpeakerItem[]>(initialSpeakers);
  const [judges, setJudges] = useState<JudgeItem[]>(initialJudges);
  const [roomCards, setRoomCards] = useState<RoomCardItem[]>(initialRoomCards);
  const [roomMentors, setRoomMentors] = useState<RoomMentorItem[]>(initialRoomMentors);
  const [courses, setCourses] = useState<AdminCourseConfigItem[]>(initialCourses);
  const [batches, setBatches] = useState<AdminBatchConfigItem[]>(initialBatches);

  const [activeTab, setActiveTab] = useState<'hero' | 'events' | 'testimonials' | 'stateHeads' | 'speakersJudges' | 'room'>('hero');
  const [viewportMode, setViewportMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [isDirty, setIsDirty] = useState(false);

  const [isPublishing, startPublishTransition] = useTransition();
  const [publishStatus, setPublishStatus] = useState<PublishStatus>('idle');
  const [publishErrorMsg, setPublishErrorMsg] = useState<string | null>(null);

  const updateSiteConfig = (updates: Partial<SiteConfig>) => {
    setSiteConfig((prev) => ({ ...prev, ...updates }));
    setIsDirty(true);
  };

  const updateEvent = (id: string, updates: Partial<EventItem>) => {
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, ...updates } : e)));
    setIsDirty(true);
  };

  const addEvent = (newEvent: EventItem) => {
    setEvents((prev) => [...prev, newEvent]);
    setIsDirty(true);
  };

  const removeEvent = (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
    setIsDirty(true);
  };

  const updateTestimonial = (id: string, updates: Partial<TestimonialItem>) => {
    setTestimonials((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
    setIsDirty(true);
  };

  const addTestimonial = (newTestimonial: TestimonialItem) => {
    setTestimonials((prev) => [...prev, newTestimonial]);
    setIsDirty(true);
  };

  const removeTestimonial = (id: string) => {
    setTestimonials((prev) => prev.filter((t) => t.id !== id));
    setIsDirty(true);
  };

  const updateStateHead = (id: string, updates: Partial<StateHeadItem>) => {
    setStateHeads((prev) => prev.map((sh) => (sh.id === id ? { ...sh, ...updates } : sh)));
    setIsDirty(true);
  };

  const updateSpeaker = (id: string, updates: Partial<SpeakerItem>) => {
    setSpeakers((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
    setIsDirty(true);
  };

  const addSpeaker = (newSpeaker: SpeakerItem) => {
    setSpeakers((prev) => [...prev, newSpeaker]);
    setIsDirty(true);
  };

  const removeSpeaker = (id: string) => {
    setSpeakers((prev) => prev.filter((s) => s.id !== id));
    setIsDirty(true);
  };

  const updateJudge = (id: string, updates: Partial<JudgeItem>) => {
    setJudges((prev) => prev.map((j) => (j.id === id ? { ...j, ...updates } : j)));
    setIsDirty(true);
  };

  const addJudge = (newJudge: JudgeItem) => {
    setJudges((prev) => [...prev, newJudge]);
    setIsDirty(true);
  };

  const removeJudge = (id: string) => {
    setJudges((prev) => prev.filter((j) => j.id !== id));
    setIsDirty(true);
  };

  const updateRoomCard = (id: string, updates: Partial<RoomCardItem>) => {
    setRoomCards((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
    setIsDirty(true);
  };

  const addRoomCard = (newCard: RoomCardItem) => {
    setRoomCards((prev) => [...prev, newCard]);
    setIsDirty(true);
  };

  const removeRoomCard = (id: string) => {
    setRoomCards((prev) => prev.filter((c) => c.id !== id));
    setIsDirty(true);
  };

  const updateRoomMentor = (id: string, updates: Partial<RoomMentorItem>) => {
    setRoomMentors((prev) => prev.map((m) => (m.id === id ? { ...m, ...updates } : m)));
    setIsDirty(true);
  };

  const addRoomMentor = (newMentor: RoomMentorItem) => {
    setRoomMentors((prev) => [...prev, newMentor]);
    setIsDirty(true);
  };

  const removeRoomMentor = (id: string) => {
    setRoomMentors((prev) => prev.filter((m) => m.id !== id));
    setIsDirty(true);
  };

  const updateCourse = (id: string, updates: Partial<AdminCourseConfigItem>) => {
    setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
    setIsDirty(true);
  };

  const addBatch = (newBatch: AdminBatchConfigItem) => {
    setBatches((prev) => [...prev, newBatch]);
    setIsDirty(true);
  };

  const updateBatch = (id: string, updates: Partial<AdminBatchConfigItem>) => {
    setBatches((prev) => prev.map((b) => (b.id === id ? { ...b, ...updates } : b)));
    setIsDirty(true);
  };

  const removeBatch = (id: string) => {
    setBatches((prev) => prev.filter((b) => b.id !== id));
    setIsDirty(true);
  };

  const discardDraft = () => {
    setSiteConfig(baseline.siteConfig);
    setEvents(baseline.events);
    setTestimonials(baseline.testimonials);
    setStateHeads(baseline.stateHeads);
    setSpeakers(baseline.speakers);
    setJudges(baseline.judges);
    setRoomCards(baseline.roomCards || initialRoomCards || []);
    setRoomMentors(baseline.roomMentors || initialRoomMentors || []);
    setCourses(baseline.courses || initialCourses || []);
    setBatches(baseline.batches || initialBatches || []);
    setIsDirty(false);
  };

  const resetPublishStatus = () => {
    setPublishStatus('idle');
    setPublishErrorMsg(null);
  };

  const publishLive = async () => {
    setPublishStatus('saving');
    setPublishErrorMsg(null);

    startPublishTransition(async () => {
      try {
        setPublishStatus('saving');
        await new Promise((r) => setTimeout(r, 600)); // Visual pacing for step 1

        setPublishStatus('purging_cache');
        const res = await onPublish({ siteConfig, events, testimonials, stateHeads, speakers, judges, roomCards, roomMentors, courses, batches });

        if (res.success) {
          setIsDirty(false);
          setPublishStatus('success');
        } else {
          setPublishStatus('error');
          setPublishErrorMsg(res.error || 'Failed to commit updates to database.');
        }
      } catch (err: unknown) {
        setPublishStatus('error');
        setPublishErrorMsg(err instanceof Error ? err.message : 'Unknown network error.');
      }
    });
  };

  return (
    <DraftContext.Provider
      value={{
        siteConfig,
        events,
        testimonials,
        stateHeads,
        speakers,
        judges,
        roomCards,
        updateSiteConfig,
        updateEvent,
        addEvent,
        removeEvent,
        updateTestimonial,
        addTestimonial,
        removeTestimonial,
        updateStateHead,
        updateSpeaker,
        addSpeaker,
        removeSpeaker,
        updateJudge,
        addJudge,
        removeJudge,
        updateRoomCard,
        addRoomCard,
        removeRoomCard,
        roomMentors,
        updateRoomMentor,
        addRoomMentor,
        removeRoomMentor,
        courses,
        updateCourse,
        batches,
        addBatch,
        updateBatch,
        removeBatch,
        isDirty,
        activeTab,
        setActiveTab,
        viewportMode,
        setViewportMode,
        discardDraft,
        isPublishing,
        publishStatus,
        publishErrorMsg,
        publishLive,
        resetPublishStatus,
      }}
    >
      {children}
    </DraftContext.Provider>
  );
}

export function useDraft() {
  const context = useContext(DraftContext);
  if (!context) {
    throw new Error('useDraft must be used within a DraftProvider');
  }
  return context;
}
