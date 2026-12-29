export interface AdminNavItem {
  id: string;
  label: string;
  href: string;
  group: 'Landing Page Content' | 'People & Community' | 'Course Catalog' | 'Operations';
  description: string;
  badge?: string;
  /** Page saves by itself, so it has no draft preview. */
  hidePreview?: boolean;
}

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  {
    id: 'hero',
    label: 'Hero & Media',
    href: '/admin/hero',
    group: 'Landing Page Content',
    description: 'Headline copy, video, poster & primary CTA URL',
  },
  {
    id: 'events',
    label: 'Events & Hackathons',
    href: '/admin/events',
    group: 'Landing Page Content',
    description: 'Campus events, venues, dates & cover imagery',
  },
  {
    id: 'room',
    label: 'Be in the Room',
    href: '/admin/room',
    group: 'Landing Page Content',
    description: 'Interactive pillar cards & studio highlights',
  },
  {
    id: 'testimonials',
    label: 'Testimonials',
    href: '/admin/testimonials',
    group: 'People & Community',
    description: 'Student quotes, star ratings & LinkedIn links',
  },
  {
    id: 'stateHeads',
    label: 'State Heads',
    href: '/admin/state-heads',
    group: 'People & Community',
    description: 'Regional community & state leadership cards',
  },
  {
    id: 'speakersJudges',
    label: 'Speakers & Judges',
    href: '/admin/speakers-judges',
    group: 'People & Community',
    description: 'Previous guest speakers & hackathon panel judges',
  },
  {
    id: 'courseDetails',
    label: 'Course Details',
    href: '/admin/course-details',
    group: 'Course Catalog',
    description: 'Configure course names, durations, thumbnails & cohorts',
    badge: 'Courses',
  },
  {
    id: 'pricing',
    label: 'Pricing',
    href: '/admin/pricing',
    group: 'Operations',
    description: 'Course fee and pre-registration amount',
    hidePreview: true,
  },
  {
    id: 'coupons',
    label: 'Counsellor IDs',
    href: '/admin/coupons',
    group: 'Operations',
    description: 'Create counsellor IDs and see how often each was used',
    hidePreview: true,
  },
];
