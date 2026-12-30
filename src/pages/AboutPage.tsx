import React from 'react';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import {
  historyTimeline,
  coreValues,
  headteacherMessage,
  leadershipTeam,
  campusFacilities,
} from '../data/aboutData';

export const AboutPage: React.FC = () => {
  return (
    <>
      <PageHero
        eyebrow="About Northfield Academy"
        title="Grounded in values. Focused on the whole child."
        description="An introduction to our fictional demonstration school’s ethos, leadership, facilities, and quiet approach to independent education in Kenya."
        breadcrumb="About"
        image="/images/hero-campus-new.jpg"
        imageAlt="Main academic building framed by mature green trees"
      />

      {/* Headteacher's Message */}
      <section className="bg-[var(--brand-surface)] py-14 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5">
              <div className="aspect-[4/3.6] sm:aspect-[4/4.8] overflow-hidden bg-[var(--brand-surface-alt)]">
                <img
                  src={headteacherMessage.image}
                  alt={headteacherMessage.imageAlt}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="mt-5 pt-4 border-t border-[var(--brand-rule)]">
                <p className="font-serif text-[1.4rem] text-[var(--brand-primary)]">
                  {headteacherMessage.name}
                </p>
                <p className="text-[13px] text-[var(--brand-ink-muted)]">{headteacherMessage.role}</p>
              </div>
            </Reveal>

            <Reveal delayMs={90} className="lg:col-span-7">
              <SectionHeading
                eyebrow={headteacherMessage.eyebrow}
                title={headteacherMessage.greeting}
              />
              <div className="mt-8 space-y-5 text-[16px] leading-[1.82] text-[var(--brand-ink-muted)] max-w-[62ch]">
                {headteacherMessage.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 sm:mt-10">
                <Button to="/admissions#enquiry" variant="outline-dark" size="md" className="w-full sm:w-auto">
                  Book a Meeting &amp; Campus Walk
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[var(--brand-primary)] text-[#F7F6F0] py-14 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 lg:gap-20">
          <div className="border-t border-[#C8B282]/50 pt-6 sm:pt-8">
            <p className="text-[11.5px] uppercase tracking-[0.18em] text-[#C8B282] mb-3 sm:mb-4">Our Vision</p>
            <h2 className="font-serif text-[1.7rem] sm:text-[2.4rem] leading-[1.22] sm:leading-[1.2] text-[#F7F6F0]">
              To nurture thoughtful, principled young people equipped to contribute with wisdom and
              kindness to Kenya and the wider world.
            </h2>
          </div>
          <div className="border-t border-[#C8B282]/50 pt-6 sm:pt-8">
            <p className="text-[11.5px] uppercase tracking-[0.18em] text-[#C8B282] mb-3 sm:mb-4">Our Mission</p>
            <h2 className="font-serif text-[1.7rem] sm:text-[2.4rem] leading-[1.22] sm:leading-[1.2] text-[#F7F6F0]">
              To provide a warm, intellectually engaging school environment where every learner is
              challenged, supported, and known by name.
            </h2>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Core Values"
            title="The quiet standards that shape our daily life."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[var(--brand-rule)] pt-10">
            {coreValues.map((value, idx) => (
              <div key={value.title} className="space-y-3">
                <p className="font-serif text-[1.5rem] text-[var(--brand-accent-text)]">0{idx + 1}</p>
                <h3 className="font-serif text-[1.7rem] leading-[1.18] text-[var(--brand-primary)]">
                  {value.title}
                </h3>
                <p className="text-[14.5px] leading-[1.7] text-[var(--brand-ink-muted)]">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* School History Timeline */}
      <section className="bg-[var(--brand-surface-alt)] border-y border-[var(--brand-rule)] py-14 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Our Story"
                title="Built steadily, chapter by chapter."
                description="Use this structured history band to share verified founding dates and milestones when customising for a client school."
              />
            </div>

            <div className="lg:col-span-7 lg:col-start-6 border-t border-[var(--brand-rule)]">
              {historyTimeline.map((entry) => (
                <div
                  key={entry.period}
                  className="py-8 border-b border-[var(--brand-rule)] grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6"
                >
                  <p className="sm:col-span-4 text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--brand-accent-text)] pt-1">
                    {entry.period}
                  </p>
                  <div className="sm:col-span-8">
                    <h3 className="font-serif text-[1.75rem] leading-[1.18] text-[var(--brand-primary)]">
                      {entry.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.72] text-[var(--brand-ink-muted)]">
                      {entry.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Directory */}
      <section className="bg-[var(--brand-surface)] py-14 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Leadership"
            title="Educators stewarding the school community."
            description="Sample fictional profiles showing how senior leadership, heads of stage, and pastoral leads can be presented clearly."
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[var(--brand-rule)] pt-10">
            {leadershipTeam.map((leader) => (
              <div key={leader.name} className="space-y-2 pb-6 border-b border-[var(--brand-rule)]">
                <h3 className="font-serif text-[1.6rem] leading-[1.18] text-[var(--brand-primary)]">
                  {leader.name}
                </h3>
                <p className="text-[12px] uppercase tracking-[0.1em] text-[var(--brand-accent-text)] font-medium">
                  {leader.role}
                </p>
                <p className="pt-2 text-[14.5px] leading-[1.68] text-[var(--brand-ink-muted)]">
                  {leader.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* School Facilities */}
      <section id="facilities" className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Campus & Facilities"
            title="Spaces designed for focus, play, and making."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {campusFacilities.map((facility) => (
              <article key={facility.name} className="group">
                <div className="aspect-[4/3] overflow-hidden bg-[var(--brand-surface-alt)]">
                  <img
                    src={facility.image}
                    alt={facility.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="pt-5">
                  <p className="text-[11px] uppercase tracking-[0.15em] text-[var(--brand-accent-text)] font-medium">
                    {facility.category}
                  </p>
                  <h3 className="mt-1.5 font-serif text-[1.65rem] leading-[1.18] text-[var(--brand-primary)]">
                    {facility.name}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.68] text-[var(--brand-ink-muted)]">
                    {facility.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
