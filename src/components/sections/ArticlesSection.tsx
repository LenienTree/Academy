import Link from "next/link";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { ARTICLES } from "@/content/articles";

export function ArticlesSection() {
  return (
    <section className="sec deep" id="articles">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">Free to read</p>
          <h2 className="h2">Learn something today.</h2>
        </div>
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {ARTICLES.slice(0, 3).map((article) => (
            <ArticleCard key={article.slug} article={article} heading="h3" />
          ))}
        </div>
        <div className="center-btn">
          <Link className="btn line" href="/articles">
            All articles
          </Link>
        </div>
      </div>
    </section>
  );
}
