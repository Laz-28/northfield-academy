import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { newsArticles } from '../data/newsData';
import { NotFoundPage } from './NotFoundPage';

export const ArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = newsArticles.find((a) => a.slug === slug);

  if (!article) return <NotFoundPage />;

  const related = newsArticles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <article className="bg-[var(--brand-surface)]">
        {/* Header */}
        <header className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-8 sm:pt-14 sm:pb-10 lg:pt-20">
          <Link
            to="/news"
            className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--brand-primary)] hover:opacity-75 transition-opacity mb-6 sm:mb-8 py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to News &amp; Events</span>
          </Link>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] sm:text-[12px] uppercase tracking-[0.14em] text-[var(--brand-ink-muted)] mb-4">
            <span className="text-[var(--brand-primary)] font-medium">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="font-serif text-[1.95rem] sm:text-[3.2rem] lg:text-[3.7rem] leading-[1.1] sm:leading-[1.08] text-[var(--brand-primary)]">
            {article.title}
          </h1>
          <p className="mt-4 sm:mt-5 text-[16px] sm:text-[18px] leading-[1.65] text-[var(--brand-ink-muted)]">
            {article.excerpt}
          </p>
          <p className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-[var(--brand-rule)] text-[13px] text-[var(--brand-ink-muted)]">
            Published by <span className="text-[var(--brand-ink)] font-medium">{article.author}</span>
          </p>
        </header>

        {/* Hero Image */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[var(--brand-surface-alt)]">
            <img
              src={article.image}
              alt={article.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Body */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 lg:py-20 space-y-5 sm:space-y-6 text-[16px] sm:text-[17px] leading-[1.8] sm:leading-[1.85] text-[var(--brand-ink)]">
          {article.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}

          <div className="mt-12 p-6 bg-[var(--brand-surface-alt)] border-l-2 border-[var(--brand-accent)] text-[14px] leading-[1.68] text-[var(--brand-ink-muted)]">
            <strong className="text-[var(--brand-primary)] font-medium">Template Placeholder:</strong>{' '}
            Replace this sample article inside <code className="text-[12.5px]">src/data/newsData.ts</code>{' '}
            or connect a CMS to manage announcements dynamically.
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="bg-white border-t border-[var(--brand-rule)] py-12 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <h2 className="font-serif text-[2rem] sm:text-[2.4rem] text-[var(--brand-primary)] mb-10">
            More from the Journal
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((item) => (
              <article key={item.slug} className="group border-b border-[var(--brand-rule)] pb-6">
                <Link
                  to={`/news/${item.slug}`}
                  className="block aspect-[16/10] overflow-hidden bg-[var(--brand-surface-alt)]"
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </Link>
                <p className="mt-4 text-[11px] uppercase tracking-[0.13em] text-[var(--brand-accent-text)] font-medium">
                  {item.category} · {item.date}
                </p>
                <h3 className="mt-1.5 font-serif text-[1.5rem] leading-[1.2] text-[var(--brand-primary)]">
                  <Link to={`/news/${item.slug}`} className="hover:opacity-80 transition-opacity">
                    {item.title}
                  </Link>
                </h3>
                <Link
                  to={`/news/${item.slug}`}
                  className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.1em] text-[var(--brand-primary)]"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
