import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/types/article';

interface ArticleCardProps {
  article: Article;
  /** Use h2 directly under a page title, and h3 inside a section. */
  heading: 'h2' | 'h3';
  /** Larger, and two columns wide where the grid has room. */
  featured?: boolean;
}

export function ArticleCard({ article, heading: Heading, featured = false }: ArticleCardProps) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className={`group grid content-start gap-3 ${featured ? 'sm:col-span-2' : ''}`}
    >
      <Image
        src={article.cover}
        alt=""
        width={1600}
        height={900}
        sizes={featured ? '(max-width: 1240px) 100vw, 760px' : '(max-width: 640px) 100vw, 400px'}
        className="block w-full h-auto border border-ink transition-transform duration-300 group-hover:-translate-y-1.5"
      />
      <p className="eyebrow">{article.topic}</p>
      <Heading
        className={`leading-[1.12] tracking-[-0.01em] decoration-[1.5px] underline-offset-4 group-hover:underline ${
          featured ? 'text-[26px] sm:text-[38px]' : 'text-[26px]'
        }`}
      >
        {article.title}
      </Heading>
      <p className="text-[15px] text-ink-60">{article.description}</p>
    </Link>
  );
}
