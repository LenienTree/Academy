import type { Article } from '@/types/article';
import { autocadCommands } from './autocad-commands-for-beginners';
import { firstFullStackApp } from './build-your-first-full-stack-app';
import { startWebSecurity } from './start-learning-web-security';
import { uiUxCaseStudy } from './ui-ux-case-study';
import { vlsiPhysicalDesignFlow } from './vlsi-physical-design-flow';

/** In the order they are shown. The home page shows the first three. */
export const ARTICLES: Article[] = [
  firstFullStackApp,
  vlsiPhysicalDesignFlow,
  uiUxCaseStudy,
  autocadCommands,
  startWebSecurity,
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}
