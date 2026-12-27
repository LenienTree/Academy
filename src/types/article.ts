import type { ComponentType } from 'react';
import type { CourseSlug } from '@/lib/register/courses';

export interface Article {
  slug: string;
  title: string;
  /** Shown under the title, on the card and in search results. */
  description: string;
  topic: string;
  /** A 1600 x 900 picture under /public. */
  cover: string;
  coverAlt: string;
  /** YYYY-MM-DD */
  published: string;
  /** The course offered at the end of the article. */
  course: CourseSlug;
  Body: ComponentType;
}
