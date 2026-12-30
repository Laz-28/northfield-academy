import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { schoolConfig } from '../config/schoolConfig';
import {
  educationalPillars,
  schoolLifeHighlights,
  testimonials,
  demoSnapshotItems,
} from '../data/homeData';
import { newsArticles } from '../data/newsData';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';

export const HomePage: React.FC = () => {
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(0);

  const activePillar = educationalPillars[activePillarIndex];
  const activeTestimonial = testimonials[activeTestimonialIndex];

  const featuredArticle = newsArticles[0];
  const secondaryArticles = newsArticles.slice(1, 4);

  return (
    <>
      {/* ─── B. HERO SECTION ─────────────────────────────────────────── */}
      <section className="relative min-h-[calc(100svh-100px)] sm:min-h-[78vh] lg:min-h-[86vh] flex items-end bg-[var(--brand-primary-dark)] overflow-hidden">
        <img
          src={schoolConfig.hero.image}
          alt={schoolConfig.hero.imageAlt}
          className="absolute inset-0 w-full h-full object-cover object-center"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0D211B]/92 via-[#102922]/52 to-[#102922]/25"
          aria-hidden="true"
        />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-20 pb-10 sm:pt-28 sm:pb-16 lg:pb-24">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4 sm:mb-5 text-[10.5px] sm:text-[11.5px] font-medium uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#D7C499]">
              <span className="inline-block w-6 sm:w-8 h-px bg-[#D7C499] shrink-0" aria-hidden="true" />
              <span>{schoolConfig.hero.eyebrow}</span>
            </div>

            <h1 className="font-serif text-[2.35rem] min-[400px]:text-[2.7rem] sm:text-[4rem] lg:text-[5.15rem] leading-[1.06] sm:leading-[1.03] font-medium text-[#F7F6F0] tracking-[-0.02em]">
              {schoolConfig.hero.headline}
            </h1>

            <p className="mt-4 sm:mt-6 text-[15.5px] sm:text-[18.5px] leading-[1.64] sm:leading-[1.68] text-[#ECEEE9] max-w-[54ch]">
              {schoolConfig.hero.subtext}
            </p>

            <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <Button to={schoolConfig.hero.primaryCta.to} variant="ivory" size="lg" className="w-full sm:w-auto">
                {schoolConfig.hero.primaryCta.label}
              </Button>
              <Button to={schoolConfig.hero.secondaryCta.to} variant="outline-light" size="lg" className="w-full sm:w-auto">
                {schoolConfig.hero.secondaryCta.label}
              </Button>
            </div>
          </div>

          <div className="mt-9 sm:mt-14 pt-5 sm:pt-6 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 text-[11px] sm:text-[12px] tracking-[0.09em] sm:tracking-[0.1em] uppercase text-[#D8DFD9]">
            <span>{schoolConfig.admissions.intakeLabel}</span>
            <Link
              to="/admissions#enquiry"
              className="inline-flex items-center gap-2 text-[#F7F6F0] hover:text-[#D7C499] transition-colors py-1"
            >
              <span>Arrange a Private Campus Visit</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── C. INTRODUCTION / OUR SCHOOL ────────────────────────────── */}
      <section className="bg-[var(--brand-surface)] py-14 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5">
              <div className="relative">
                <div className="aspect-[4/3] sm:aspect-[4/5] overflow-hidden bg-[var(--brand-surface-alt)]">
                  <img
                    src="/images/library-tables.jpg"
                    alt="Warm timber reading tables beside tall sunlit windows inside the school library"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div
                  className="hidden sm:block absolute -bottom-4 -right-4 w-24 h-24 border-r border-b border-[var(--brand-accent)] pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-6 lg:col-start-7">
              <SectionHeading
                eyebrow="Our School"
                title="A calm, purposeful place to grow up well."
                description="At Northfield Academy, strong academics sit comfortably alongside warmth, unhurried curiosity, and genuine care for the young person behind every exercise book."
              />

              <p className="mt-5 text-[15.5px] leading-[1.78] text-[var(--brand-ink-muted)] max-w-[58ch]">
                Designed as a reusable template for independent schools across Kenya, this space
                balances editorial storytelling with practical clarity — helping prospective
                parents understand school culture while keeping everyday information effortless to
                find.
              </p>

              {/* Transparent placeholder snapshot row */}
              <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-[var(--brand-rule)] grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-6 sm:gap-6">
                {demoSnapshotItems.map((item) => (
                  <div key={item.label}>
                    <p className="font-serif text-[1.45rem] text-[var(--brand-primary)] leading-none">
                      {item.value}
                    </p>
                    <p className="mt-2 text-[11.5px] font-medium uppercase tracking-[0.09em] text-[var(--brand-ink)]">
                      {item.label}
                    </p>
                    <p className="mt-1 text-[11.5px] leading-snug text-[var(--brand-ink-muted)]">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <Link
                  to="/about"
                  className="editorial-link text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--brand-primary)]"
                >
                  <span>Read About Our School</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── D. OUR EDUCATIONAL APPROACH (Editorial Interactive Split) ─ */}
      <section className="bg-[var(--brand-surface-alt)] border-y border-[var(--brand-rule)] py-14 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14">
            <SectionHeading
              eyebrow="Educational Approach"
              title="Three pillars guiding every school day."
            />
            <p className="text-[15px] leading-[1.7] text-[var(--brand-ink-muted)] max-w-sm">
              Select a pillar to explore how scholarly rigour, character formation, and creative
              discovery work together.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Interactive Pillar List */}
            <div className="lg:col-span-5 border-t border-[var(--brand-rule)]">
              {educationalPillars.map((pillar, idx) => {
                const isActive = idx === activePillarIndex;
                return (
                  <div
                    key={pillar.number}
                    className={`border-b border-[var(--brand-rule)] transition-colors ${
                      isActive ? 'bg-[var(--brand-surface)]/80' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActivePillarIndex(idx)}
                      aria-expanded={isActive}
                      className="w-full py-5 px-3 sm:py-7 sm:px-5 text-left flex items-start gap-3.5 sm:gap-5 cursor-pointer group"
                    >
                      <span
                        className={`font-serif text-[1.25rem] sm:text-[1.45rem] leading-none pt-1 transition-colors shrink-0 ${
                          isActive ? 'text-[var(--brand-accent-text)]' : 'text-[#5F6762]'
                        }`}
                      >
                        {pillar.number}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-3">
                          <h3
                            className={`font-serif text-[1.45rem] sm:text-[1.75rem] leading-[1.15] transition-colors ${
                              isActive
                                ? 'text-[var(--brand-primary)]'
                                : 'text-[var(--brand-ink)] group-hover:text-[var(--brand-primary)]'
                            }`}
                          >
                            {pillar.title}
                          </h3>
                          <ArrowRight
                            className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                              isActive
                                ? 'text-[var(--brand-primary)] translate-x-0.5'
                                : 'text-[#5F6762] group-hover:translate-x-1'
                            }`}
                          />
                        </div>
                        <p className="mt-1 text-[12px] uppercase tracking-[0.12em] text-[var(--brand-ink-muted)]">
                          {pillar.subtitle}
                        </p>
                        {isActive && (
                          <p className="mt-4 text-[15px] leading-[1.72] text-[var(--brand-ink-muted)]">
                            {pillar.description}
                          </p>
                        )}
                      </div>
                    </button>

                    {/* Mobile inline preview image */}
                    {isActive && (
                      <div className="lg:hidden px-3 sm:px-4 pb-5 sm:pb-6">
                        <div className="aspect-[4/3] overflow-hidden bg-[var(--brand-rule)]">
                          <img
                            src={pillar.image}
                            alt={pillar.imageAlt}
                            className="w-full h-full object-cover object-top"
                            loading="lazy"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-8 px-4 sm:px-5">
                <Link
                  to="/academics"
                  className="editorial-link text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--brand-primary)]"
                >
                  <span>Explore Our Academics</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Desktop Featured Photograph */}
            <div className="hidden lg:block lg:col-span-7">
              <div className="aspect-[16/11] overflow-hidden bg-[var(--brand-rule)]">
                <img
                  key={activePillar.image}
                  src={activePillar.image}
                  alt={activePillar.imageAlt}
                  className="w-full h-full object-cover object-top transition-opacity duration-500"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-[13px] text-[var(--brand-ink-muted)]">
                <span>
                  <strong className="font-medium text-[var(--brand-primary)]">
                    {activePillar.number} · {activePillar.title}
                  </strong>{' '}
                  — {activePillar.subtitle}
                </span>
                <span className="text-[11.5px] uppercase tracking-[0.12em]">
                  Sample Campus Photography
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── E. ACADEMICS / EDUCATIONAL LEVELS ───────────────────────── */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-16">
            <SectionHeading
              eyebrow="Learning Stages"
              title="Thoughtful progression from early curiosity to young adulthood."
            />
            <p className="text-[13px] leading-[1.6] text-[var(--brand-ink-muted)] max-w-xs border-l-2 border-[var(--brand-accent)] pl-4">
              All grade divisions and curricula (CBC/CBE, Cambridge, or dual-track) are fully
              configurable in <code className="text-[12px]">schoolConfig.ts</code>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-start">
            {schoolConfig.educationalLevels.map((level, index) => (
              <Reveal
                key={level.id}
                delayMs={index * 90}
                className={index === 1 ? 'md:mt-10' : ''}
              >
                <article className="group flex flex-col">
                  <Link
                    to={level.link}
                    className={`block overflow-hidden bg-[var(--brand-surface-alt)] ${
                      index === 1 ? 'aspect-[4/4.3]' : 'aspect-[4/3.2]'
                    }`}
                  >
                    <img
                      src={level.image}
                      alt={level.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  </Link>

                  <div className="pt-6 pb-2 border-b border-[var(--brand-rule)] flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-3 text-[11.5px] uppercase tracking-[0.14em] text-[var(--brand-ink-muted)]">
                      <span>{level.grades}</span>
                      <span>{level.ageRange}</span>
                    </div>

                    <h3 className="mt-3 font-serif text-[2rem] leading-[1.12] text-[var(--brand-primary)]">
                      <Link to={level.link} className="hover:opacity-80 transition-opacity">
                        {level.label}
                      </Link>
                    </h3>

                    <p className="mt-3 text-[15px] leading-[1.7] text-[var(--brand-ink-muted)]">
                      {level.summary}
                    </p>

                    <div className="mt-6 mb-4">
                      <Link
                        to={level.link}
                        className="editorial-link text-[12.5px] font-medium uppercase tracking-[0.12em] text-[var(--brand-primary)]"
                      >
                        <span>Explore {level.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── F. SCHOOL LIFE (Dark Forest Editorial Collage) ──────────── */}
      <section className="bg-[var(--brand-primary)] text-[#F7F6F0] py-14 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14">
            <SectionHeading
              eyebrow="Student Life"
              title="A rich life beyond the classroom walls."
              tone="light"
              description="Sport, music, clubs, inquiry, and community stewardship help students discover lasting friendships and quiet confidence."
            />
            <Button to="/student-life" variant="outline-light" size="md" className="w-full sm:w-auto self-start md:self-auto">
              Explore Student Life
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 lg:gap-6">
            {/* Sports - Wide lead */}
            <Link
              to="/student-life#sports"
              className="group relative md:col-span-7 aspect-[4/3.4] sm:aspect-[16/10] md:aspect-[16/10.5] overflow-hidden bg-[#102922]"
            >
              <img
                src={schoolLifeHighlights[0].image}
                alt={schoolLifeHighlights[0].imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D211B]/90 via-[#0D211B]/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#D7C499]">
                  {schoolLifeHighlights[0].category}
                </p>
                <h3 className="mt-1 sm:mt-1.5 font-serif text-[1.6rem] sm:text-[2.2rem] leading-[1.1] text-white">
                  {schoolLifeHighlights[0].title}
                </h3>
                <p className="mt-1.5 sm:mt-2 text-[13.5px] sm:text-[14.5px] leading-[1.55] sm:leading-[1.6] text-[#DCE1DC] max-w-md">
                  {schoolLifeHighlights[0].description}
                </p>
              </div>
            </Link>

            {/* Arts - Tall right */}
            <Link
              to="/student-life#arts"
              className="group relative md:col-span-5 aspect-[4/3.4] sm:aspect-[4/4.2] md:aspect-auto overflow-hidden bg-[#102922]"
            >
              <img
                src={schoolLifeHighlights[1].image}
                alt={schoolLifeHighlights[1].imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D211B]/90 via-[#0D211B]/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#D7C499]">
                  {schoolLifeHighlights[1].category}
                </p>
                <h3 className="mt-1 sm:mt-1.5 font-serif text-[1.55rem] sm:text-[1.85rem] leading-[1.12] text-white">
                  {schoolLifeHighlights[1].title}
                </h3>
                <p className="mt-1.5 sm:mt-2 text-[13.5px] sm:text-[14px] leading-[1.55] sm:leading-[1.6] text-[#DCE1DC]">
                  {schoolLifeHighlights[1].description}
                </p>
              </div>
            </Link>

            {/* Bottom 3 balanced editorial tiles */}
            {schoolLifeHighlights.slice(2).map((item) => (
              <Link
                key={item.id}
                to={`/student-life#${item.id === 'community' ? 'clubs' : item.id}`}
                className="group relative md:col-span-4 aspect-[4/3] sm:aspect-[4/3.1] overflow-hidden bg-[#102922]"
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D211B]/88 via-[#0D211B]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <p className="text-[10.5px] uppercase tracking-[0.16em] text-[#D7C499]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-serif text-[1.55rem] leading-[1.15] text-white">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── G. A SCHOOL COMMUNITY (Editorial Pull-Quote) ────────────── */}
      <section className="bg-[var(--brand-surface)] py-14 sm:py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <div className="inline-flex items-center gap-3 text-[11px] sm:text-[11.5px] font-medium uppercase tracking-[0.18em] text-[var(--brand-primary)] mb-6 sm:mb-8">
            <span className="inline-block w-6 sm:w-7 h-px bg-[var(--brand-accent)]" aria-hidden="true" />
            <span>A School Community</span>
            <span className="inline-block w-6 sm:w-7 h-px bg-[var(--brand-accent)]" aria-hidden="true" />
          </div>

          <blockquote className="font-serif italic text-[1.45rem] sm:text-[2.35rem] lg:text-[2.65rem] leading-[1.35] sm:leading-[1.3] text-[var(--brand-primary)]">
            “{activeTestimonial.quote}”
          </blockquote>

          <div className="mt-6 sm:mt-8 space-y-1">
            <p className="text-[14.5px] font-medium text-[var(--brand-ink)]">
              {activeTestimonial.author}
            </p>
            <p className="text-[13px] text-[var(--brand-ink-muted)]">{activeTestimonial.role}</p>
            <p className="pt-2 text-[10.5px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#6B5B38]">
              {activeTestimonial.placeholderTag} — replace with verified quotes &amp; consent
            </p>
          </div>

          <div className="mt-8 sm:mt-10 flex items-center justify-center gap-3" role="tablist" aria-label="Testimonials">
            {testimonials.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeTestimonialIndex}
                onClick={() => setActiveTestimonialIndex(idx)}
                className={`min-h-[44px] min-w-[52px] px-4 py-2 text-[12px] tracking-[0.12em] uppercase border transition-colors cursor-pointer ${
                  idx === activeTestimonialIndex
                    ? 'border-[var(--brand-primary)] bg-[var(--brand-primary)] text-white'
                    : 'border-[var(--brand-rule)] text-[var(--brand-ink-muted)] hover:border-[var(--brand-primary)]'
                }`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── H. ADMISSIONS CALL TO ACTION ────────────────────────────── */}
      <section className="relative bg-[var(--brand-primary-dark)] text-[#F7F6F0] py-16 sm:py-24 lg:py-32 overflow-hidden">
        <img
          src="/images/campus-hero.jpg"
          alt="Sunlit school quadrangle framed by trees leading to a columned academic building"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
          loading="lazy"
        />
        <div
          className="absolute inset-0 bg-[#102922]/76"
          aria-hidden="true"
        />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <p className="text-[11px] sm:text-[11.5px] font-medium uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#D7C499] mb-4 sm:mb-5">
            Admissions · {schoolConfig.admissions.intakeLabel}
          </p>
          <h2 className="font-serif text-[2.1rem] sm:text-[3.4rem] lg:text-[4rem] leading-[1.08] sm:leading-[1.06] font-medium text-[#F7F6F0]">
            {schoolConfig.admissions.ctaHeadline}
          </h2>
          <p className="mt-4 sm:mt-6 text-[15.5px] sm:text-[17.5px] leading-[1.68] sm:leading-[1.7] text-[#E1E6E1] max-w-[54ch] mx-auto">
            {schoolConfig.admissions.ctaSubtext}
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <Button to="/admissions" variant="ivory" size="lg" className="w-full sm:w-auto">
              Explore Admissions
            </Button>
            <Button to="/admissions#enquiry" variant="outline-light" size="lg" className="w-full sm:w-auto">
              Book a School Visit
            </Button>
          </div>
        </div>
      </section>

      {/* ─── I. NEWS & EVENTS (Featured Asymmetrical Split) ──────────── */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14">
            <SectionHeading
              eyebrow="Journal & Notices"
              title="News & upcoming events."
            />
            <Link
              to="/news"
              className="editorial-link text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--brand-primary)]"
            >
              <span>View All News</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Lead Story */}
            <article className="lg:col-span-7 group">
              <Link to={`/news/${featuredArticle.slug}`} className="block aspect-[16/10] overflow-hidden bg-[var(--brand-surface-alt)]">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </Link>
              <div className="pt-6">
                <div className="flex items-center gap-3 text-[11.5px] uppercase tracking-[0.14em] text-[var(--brand-ink-muted)]">
                  <span className="text-[var(--brand-primary)] font-medium">
                    {featuredArticle.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.date}</span>
                </div>
                <h3 className="mt-2.5 sm:mt-3 font-serif text-[1.7rem] sm:text-[2.35rem] leading-[1.15] text-[var(--brand-primary)]">
                  <Link to={`/news/${featuredArticle.slug}`} className="hover:opacity-80 transition-opacity">
                    {featuredArticle.title}
                  </Link>
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.7] text-[var(--brand-ink-muted)] max-w-[60ch]">
                  {featuredArticle.excerpt}
                </p>
                <div className="mt-5">
                  <Link
                    to={`/news/${featuredArticle.slug}`}
                    className="editorial-link text-[12.5px] font-medium uppercase tracking-[0.12em] text-[var(--brand-primary)]"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>

            {/* Stacked Secondary Stories */}
            <div className="lg:col-span-5 border-t border-[var(--brand-rule)] flex flex-col">
              {secondaryArticles.map((article) => (
                <article
                  key={article.slug}
                  className="py-5 sm:py-6 border-b border-[var(--brand-rule)] flex gap-3.5 sm:gap-5 group"
                >
                  <Link
                    to={`/news/${article.slug}`}
                    className="w-24 sm:w-32 shrink-0 aspect-[4/3] overflow-hidden bg-[var(--brand-surface-alt)] self-start"
                  >
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      loading="lazy"
                    />
                  </Link>
                  <div className="min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10.5px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.13em] text-[var(--brand-ink-muted)]">
                        <span className="text-[var(--brand-primary)] font-medium">
                          {article.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{article.date}</span>
                      </div>
                      <h3 className="mt-1.5 sm:mt-2 font-serif text-[1.2rem] sm:text-[1.35rem] leading-[1.22] text-[var(--brand-primary)]">
                        <Link to={`/news/${article.slug}`} className="hover:opacity-80 transition-opacity">
                          {article.title}
                        </Link>
                      </h3>
                    </div>
                    <Link
                      to={`/news/${article.slug}`}
                      className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.1em] text-[var(--brand-primary)] hover:opacity-75 transition-opacity"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
