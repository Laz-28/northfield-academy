import React, { useState } from 'react';
import { Check, Maximize2 } from 'lucide-react';
import { studentLifeSections, galleryItems } from '../data/studentLifeData';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Lightbox } from '../components/ui/Lightbox';
import { Button } from '../components/ui/Button';

export const StudentLifePage: React.FC = () => {
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(galleryItems.map((g) => g.category)))];
  const filteredGallery =
    activeCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <>
      <PageHero
        eyebrow="Student Life"
        title="Friendships, discipline, and creative discovery."
        description="Education reaches far beyond desks and exams. Sports, studios, clubs, service, and student leadership shape the rhythm of everyday life."
        breadcrumb="Student Life"
        image="/images/soccer-alt.jpg"
        imageAlt="Students playing football on a sunlit grass pitch"
      />

      {/* Sports, Arts, Clubs, Student Leadership */}
      <section className="bg-[var(--brand-surface)] py-14 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-16 sm:space-y-24 lg:space-y-28">
          {studentLifeSections.map((section, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <div
                key={section.id}
                id={section.id}
                className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[4/3] overflow-hidden bg-[var(--brand-surface-alt)]">
                    <img
                      src={section.image}
                      alt={section.imageAlt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                  <p className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[var(--brand-accent-text)] mb-3">
                    {section.eyebrow}
                  </p>
                  <h2 className="font-serif text-[2.3rem] sm:text-[2.7rem] leading-[1.1] text-[var(--brand-primary)]">
                    {section.title}
                  </h2>
                  <p className="mt-5 text-[16px] leading-[1.78] text-[var(--brand-ink-muted)] max-w-[54ch]">
                    {section.description}
                  </p>
                  <ul className="mt-6 space-y-3 border-t border-[var(--brand-rule)] pt-6">
                    {section.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-[15px] text-[var(--brand-ink)]">
                        <Check className="w-4 h-4 text-[var(--brand-primary)] shrink-0 mt-1" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Facilities Link Banner */}
      <section className="bg-[var(--brand-primary)] text-[#F7F6F0] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-[11.5px] uppercase tracking-[0.16em] text-[#C8B282] mb-2">
              Campus Spaces
            </p>
            <h2 className="font-serif text-[1.75rem] sm:text-[2.35rem] leading-[1.15]">
              Explore our library, labs, studios, and playing fields.
            </h2>
          </div>
          <Button to="/about#facilities" variant="ivory" size="md" className="w-full sm:w-auto self-start md:self-auto">
            View Facilities
          </Button>
        </div>
      </section>

      {/* Photo Gallery with Lightbox */}
      <section id="gallery" className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-8 sm:mb-12">
            <SectionHeading
              eyebrow="Photo Gallery"
              title="Moments from school life."
              description="Select any photograph to open the full-screen viewer. All demonstration imagery can be replaced inside public/images/."
            />
          </div>

          {/* Filter tabs */}
          <div className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap gap-2 mb-8 sm:mb-10 border-b border-[var(--brand-rule)] pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
            {categories.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`shrink-0 min-h-[40px] px-4 py-2 text-[12px] font-medium uppercase tracking-[0.11em] border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)]'
                      : 'bg-transparent text-[var(--brand-ink-muted)] border-[var(--brand-rule)] hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Masonry-inspired clean grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveLightboxIndex(idx)}
                className="group text-left cursor-pointer focus:outline-none"
                aria-label={`View photograph: ${item.caption}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--brand-surface-alt)]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#102922]/0 group-hover:bg-[#102922]/35 transition-colors flex items-center justify-center">
                    <Maximize2 className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
                <div className="pt-3 flex items-baseline justify-between gap-4">
                  <p className="text-[14px] text-[var(--brand-ink)] leading-snug group-hover:text-[var(--brand-primary)] transition-colors">
                    {item.caption}
                  </p>
                  <span className="shrink-0 text-[10.5px] uppercase tracking-[0.13em] text-[var(--brand-accent-text)]">
                    {item.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        items={filteredGallery}
        activeIndex={activeLightboxIndex}
        onClose={() => setActiveLightboxIndex(null)}
        onChange={(nextIdx) => setActiveLightboxIndex(nextIdx)}
      />
    </>
  );
};
