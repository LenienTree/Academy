import type { Metadata } from 'next';
import { ArticleCard } from '@/components/articles/ArticleCard';
import { ARTICLES } from '@/content/articles';

export const metadata: Metadata = {
  title: 'Articles | Lenienttree Academy',
  description:
    'Free, practical guides to full stack development, VLSI, UI/UX, AutoCAD and web security.',
};

export default function ArticlesPage() {
  return (
    <main className="wrap">
      <div className="grid gap-4 pt-12 pb-10 md:pt-16 md:pb-12">
        <p className="eyebrow">Free to read</p>
        <h1 className="text-5xl md:text-7xl leading-none tracking-tight">Articles</h1>
        <p className="lede">
          Practical guides to the subjects we teach, with something to try in each one.
        </p>
      </div>
      <div className="grid gap-x-8 gap-y-12 pb-20 sm:grid-cols-2 lg:grid-cols-3">
        {ARTICLES.map((article, index) => (
          <ArticleCard
            key={article.slug}
            article={article}
            heading="h2"
            featured={index === 0}
          />
        ))}
      </div>
    </main>
  );
}
