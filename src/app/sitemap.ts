import type { MetadataRoute } from 'next';
import { ARTICLES } from '@/content/articles';
import { PROGRAMS } from '@/data/academyData';
import { COURSE_LIST } from '@/lib/register/courses';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/register',
    ...COURSE_LIST.map((course) => `/register/course/${course.slug}`),
    ...PROGRAMS.map((program) => `/programs/${program.key}`),
    '/articles',
    '/contact',
    '/refunds',
    '/terms',
  ];
  return [
    ...paths.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...ARTICLES.map((article) => ({
      url: `${SITE_URL}/articles/${article.slug}`,
      lastModified: article.published,
    })),
  ];
}
