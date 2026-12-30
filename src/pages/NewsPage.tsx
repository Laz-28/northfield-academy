import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { newsArticles, NEWS_CATEGORIES, type NewsCategory } from '../data/newsData';
import { PageHero } from '../components/ui/PageHero';

export const NewsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCategory = searchParams.get('category') as NewsCategory | null;
  const activeCategory: NewsCategory =
    rawCategory && NEWS_CATEGORIES.includes(rawCategory) ? rawCategory : 'All';

  const filtered =
    activeCategory === 'All'
      ? newsArticles
      : newsArticles.filter((article) => article.category === activeCategory);

  const handleCategoryChange = (cat: NewsCategory) => {
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  return (
    <>
      <PageHero
        eyebrow="News & Events"
        title="Journal, notices, and school calendar."
        description="A calm place for both prospective and current families to read announcements, academic highlights, and upcoming dates. Sample placeholder posts are shown below."
        breadcrumb="News & Events"
        image="/images/library-tables.jpg"
        imageAlt="Quiet library reading tables beside sunlit windows"
      />

      <section className="bg-[var(--brand-surface)] py-12 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          {/* Category Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 border-b border-[var(--brand-rule)] pb-5 sm:pb-6 mb-10 sm:mb-12">
            <div className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-2 sm:gap-3 -mx-4 px-4 sm:mx-0 sm:px-0">
              {NEWS_CATEGORIES.map((category) => {
                const active = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleCategoryChange(category)}
                    className={`shrink-0 min-h-[40px] px-4 py-2 text-[12px] font-medium uppercase tracking-[0.11em] border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)]'
                        : 'bg-white text-[var(--brand-ink-muted)] border-[var(--brand-rule)] hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
            {activeCategory !== 'All' && (
              <button
                type="button"
                onClick={() => handleCategoryChange('All')}
                className="self-start sm:self-auto sm:ml-auto text-[12px] uppercase tracking-[0.1em] text-[var(--brand-primary)] underline underline-offset-4 cursor-pointer py-1"
              >
                Reset filter
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <p className="py-16 text-center text-[var(--brand-ink-muted)]">
              No articles in this category yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filtered.map((article) => (
                <article
                  key={article.slug}
                  className="group flex flex-col border-b border-[var(--brand-rule)] pb-8"
                >
                  <Link
                    to={`/news/${article.slug}`}
                    className="block aspect-[16/10] overflow-hidden bg-[var(--brand-surface-alt)]"
                  >
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  </Link>
                  <div className="pt-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.14em] text-[var(--brand-ink-muted)]">
                      <span className="text-[var(--brand-primary)] font-medium">
                        {article.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                    </div>
                    <h2 className="mt-2.5 font-serif text-[1.75rem] leading-[1.18] text-[var(--brand-primary)]">
                      <Link to={`/news/${article.slug}`} className="hover:opacity-80 transition-opacity">
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-3 text-[15px] leading-[1.68] text-[var(--brand-ink-muted)] flex-1">
                      {article.excerpt}
                    </p>
                    <div className="mt-5">
                      <Link
                        to={`/news/${article.slug}`}
                        className="editorial-link text-[12.5px] font-medium uppercase tracking-[0.11em] text-[var(--brand-primary)]"
                      >
                        <span>Read Article</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
