import React from 'react';
import { PageHero } from '../components/ui/PageHero';
import { schoolConfig } from '../config/schoolConfig';

export const PrivacyPage: React.FC = () => {
  return (
    <>
      <PageHero
        eyebrow="Governance & Privacy"
        title="Privacy Policy (Template Placeholder)"
        description="Replace this draft with your school’s approved privacy notice aligned with the Kenya Data Protection Act, 2019."
        breadcrumb="Privacy Policy"
      />

      <section className="bg-[var(--brand-surface)] py-12 sm:py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 space-y-5 sm:space-y-6 text-[15.5px] sm:text-[16px] leading-[1.78] sm:leading-[1.82] text-[var(--brand-ink-muted)]">
          <h2 className="font-serif text-[2rem] text-[var(--brand-primary)]">
            1. Demonstration Template Notice
          </h2>
          <p>
            This website for <strong className="text-[var(--brand-ink)]">{schoolConfig.name}</strong>{' '}
            is a static frontend template demonstration. It does not transmit, store, or process
            personal data submitted through forms.
          </p>

          <h2 className="font-serif text-[2rem] text-[var(--brand-primary)] pt-4">
            2. Before Deploying for a Real School
          </h2>
          <p>
            Schools operating in Kenya must publish an accurate Privacy Notice explaining what
            personal information is collected (such as parent contact details and student enquiry
            records), the lawful purpose, storage safeguards, retention schedules, and Data
            Protection Officer contact details.
          </p>

          <h2 className="font-serif text-[2rem] text-[var(--brand-primary)] pt-4">
            3. Photography &amp; Learner Consent
          </h2>
          <p>
            Always obtain documented parental/guardian consent before publishing real student
            photographs, names, or testimonials on a live school website.
          </p>
        </div>
      </section>
    </>
  );
};
