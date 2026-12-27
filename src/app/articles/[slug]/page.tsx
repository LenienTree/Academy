import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArticleCard } from '@/components/articles/ArticleCard';
import { JsonLd } from '@/components/common/JsonLd';
import { ARTICLES, getArticle } from '@/content/articles';
import { COURSES_DATA } from '@/lib/register/courses';
import { SITE_NAME, SITE_URL } from '@/lib/site';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ARTICLES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return { title: `Article Not Found | ${SITE_NAME}` };
  return {
    title: `${article.title} | ${SITE_NAME}`,
    description: article.description,
    openGraph: {
      type: 'article',
      siteName: SITE_NAME,
      locale: 'en_IN',
      url: `/articles/${article.slug}`,
      title: article.title,
      publishedTime: article.published,
      images: [{ url: article.cover, width: 1600, height: 900, alt: article.coverAlt }],
    },
    twitter: { card: 'summary_large_image' },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  const { Body } = article;
  const course = COURSES_DATA[article.course];
  const position = ARTICLES.indexOf(article);
  const nextArticles = [1, 2].map((step) => ARTICLES[(position + step) % ARTICLES.length]);
  const url = `${SITE_URL}/articles/${article.slug}`;
  const academy = { '@type': 'EducationalOrganization', name: SITE_NAME, url: `${SITE_URL}/` };

  return (
    <main className="wrap">
      <article className="mx-auto max-w-[720px] pb-14">
        <Link href="/articles" className="back">
          ← All articles
        </Link>
        <header className="grid gap-5 pt-6 pb-8">
          <p className="eyebrow">{article.topic}</p>
          <h1 className="text-[40px] sm:text-6xl leading-[1.04] tracking-tight">{article.title}</h1>
          <p className="lede">{article.description}</p>
          <p className="text-sm text-ink-60">
            {SITE_NAME} ·{' '}
            <time dateTime={article.published}>
              {new Date(article.published).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                timeZone: 'UTC',
              })}
            </time>
          </p>
        </header>
        <Image
          src={article.cover}
          alt={article.coverAlt}
          width={1600}
          height={900}
          sizes="(max-width: 768px) 100vw, 720px"
          preload
          className="block w-full h-auto border border-ink"
        />
        <div className="article-body pt-10">
          <Body />
        </div>

        <aside className="flex flex-wrap items-center justify-between gap-5 mt-14 p-6 bg-cream-deep border border-ink">
          <div className="grid gap-1.5">
            <p className="eyebrow">Learn it live</p>
            <h2 className="text-3xl leading-tight">{course.title}</h2>
            <p className="text-[15px]">{course.shortDescription}</p>
          </div>
          <Link className="btn" href={`/register/course/${course.slug}`}>
            See the syllabus
          </Link>
        </aside>
      </article>

      <section className="grid gap-8 mx-auto max-w-[720px] pt-10 pb-20 border-t border-ink">
        <h2 className="text-4xl leading-none tracking-tight">Keep reading</h2>
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {nextArticles.map((next) => (
            <ArticleCard key={next.slug} article={next} heading="h3" />
          ))}
        </div>
      </section>

      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: article.title,
            description: article.description,
            image: `${SITE_URL}${article.cover}`,
            datePublished: article.published,
            author: academy,
            publisher: { ...academy, logo: `${SITE_URL}/assets/logo.png` },
            mainEntityOfPage: url,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { name: 'Home', item: `${SITE_URL}/` },
              { name: 'Articles', item: `${SITE_URL}/articles` },
              { name: article.title, item: url },
            ].map((step, index) => ({ '@type': 'ListItem', position: index + 1, ...step })),
          },
        ]}
      />
    </main>
  );
}
