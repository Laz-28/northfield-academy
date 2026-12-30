import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { schoolConfig } from '../config/schoolConfig';
import { learningApproachItems, coCurricularLinks } from '../data/academicsData';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';

export const AcademicsPage: React.FC = () => {
  const [selectedCurriculumId, setSelectedCurriculumId] = useState(schoolConfig.curricula[0].id);
  const activeCurriculum =
    schoolConfig.curricula.find((c) => c.id === selectedCurriculumId) || schoolConfig.curricula[0];

  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="Thoughtful scholarship shaped around every learner."
        description="A flexible, configurable academic framework built to serve Kenyan CBC/CBE schools, Cambridge pathways, or blended independent programmes."
        breadcrumb="Academics"
        image="/images/library-students.jpg"
        imageAlt="Students studying quietly at a wooden table in the library"
      />

      {/* Configurable Curriculum Overview */}
      <section id="curriculum" className="bg-[var(--brand-surface)] py-14 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-8 sm:mb-12">
            <SectionHeading
              eyebrow="Configurable Curriculum"
              title="Built to fit your school’s approved pathway."
              description="Preview how this template presents different curriculum models. For a real school client, retain only the curriculum tabs that apply in src/config/schoolConfig.ts."
            />
          </div>

          <div
            className="flex flex-nowrap overflow-x-auto no-scrollbar border-b border-[var(--brand-rule)] gap-5 sm:gap-7 -mx-4 px-4 sm:mx-0 sm:px-0"
            role="tablist"
            aria-label="Curriculum options"
          >
            {schoolConfig.curricula.map((item) => {
              const active = item.id === activeCurriculum.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCurriculumId(item.id)}
                  className={`shrink-0 min-h-[44px] pb-3.5 text-[12.5px] sm:text-[13.5px] font-medium uppercase tracking-[0.11em] border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'border-[var(--brand-primary)] text-[var(--brand-primary)]'
                      : 'border-transparent text-[var(--brand-ink-muted)] hover:text-[var(--brand-primary)]'
                  }`}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-5">
              <h3 className="font-serif text-[2.2rem] leading-[1.12] text-[var(--brand-primary)]">
                {activeCurriculum.name}
              </h3>
              <p className="text-[16px] leading-[1.78] text-[var(--brand-ink-muted)]">
                {activeCurriculum.overview}
              </p>
              <div className="pt-4 border-t border-[var(--brand-rule)]">
                <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[var(--brand-accent-text)] mb-2">
                  Assessment Approach
                </p>
                <p className="text-[15px] leading-[1.72] text-[var(--brand-ink-muted)]">
                  {activeCurriculum.assessmentApproach}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8 bg-white border border-[var(--brand-rule)] p-5 sm:p-9">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[var(--brand-primary)] mb-5">
                Indicative Pathway Structure
              </p>
              <ul className="space-y-4">
                {activeCurriculum.pathways.map((pathway) => (
                  <li key={pathway} className="flex items-start gap-3 text-[15px] text-[var(--brand-ink)]">
                    <Check className="w-4 h-4 text-[var(--brand-accent)] shrink-0 mt-1" />
                    <span>{pathway}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Stages (Alternating Editorial Splits) */}
      <section className="bg-white py-14 sm:py-20 lg:py-28 border-t border-[var(--brand-rule)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-16 sm:space-y-24 lg:space-y-28">
          {schoolConfig.educationalLevels.map((level, index) => {
            const reverse = index % 2 === 1;
            return (
              <div
                key={level.id}
                id={level.id}
                className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[4/3] overflow-hidden bg-[var(--brand-surface-alt)]">
                    <img
                      src={level.image}
                      alt={level.imageAlt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                  <p className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[var(--brand-accent-text)] mb-3">
                    {level.grades} · {level.ageRange}
                  </p>
                  <h2 className="font-serif text-[2.3rem] sm:text-[2.75rem] leading-[1.1] text-[var(--brand-primary)]">
                    {level.label}
                  </h2>
                  <p className="mt-5 text-[16px] leading-[1.78] text-[var(--brand-ink-muted)] max-w-[54ch]">
                    {level.summary}
                  </p>
                  <ul className="mt-6 space-y-3 border-t border-[var(--brand-rule)] pt-6">
                    {level.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-[15px] text-[var(--brand-ink)]">
                        <Check className="w-4 h-4 text-[var(--brand-primary)] shrink-0 mt-1" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-[12.5px] text-[var(--brand-ink-muted)] italic">
                    {level.curriculumNote}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Learning Approach, STEM & Academic Support */}
      <section className="bg-[var(--brand-surface-alt)] border-y border-[var(--brand-rule)] py-14 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Teaching & Support"
            title="How learning happens every day."
          />

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-10 border-t border-[var(--brand-rule)] pt-10">
            {learningApproachItems.map((item) => (
              <div key={item.title} className="space-y-4">
                <h3 className="font-serif text-[1.9rem] leading-[1.15] text-[var(--brand-primary)]">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.72] text-[var(--brand-ink-muted)]">
                  {item.description}
                </p>
                <ul className="space-y-2.5 pt-2">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-[14.5px] text-[var(--brand-ink)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-accent)] shrink-0 mt-2" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Co-Curricular Overview */}
      <section className="bg-[var(--brand-primary)] text-[#F7F6F0] py-14 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-12">
            <SectionHeading
              eyebrow="Co-Curricular Balance"
              title="Beyond textbooks and examination halls."
              tone="light"
            />
            <Button to="/student-life" variant="outline-light" size="md" className="w-full sm:w-auto self-start md:self-auto">
              Explore Student Life
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 border-t border-white/15 pt-10">
            {coCurricularLinks.map((c) => (
              <div key={c.title} className="border-b border-white/12 pb-6">
                <h3 className="font-serif text-[1.55rem] text-[#F7F6F0]">{c.title}</h3>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-[#CBD3CD]">{c.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
