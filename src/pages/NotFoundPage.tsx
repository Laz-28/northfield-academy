import React from 'react';
import { Button } from '../components/ui/Button';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="bg-[var(--brand-surface)] py-20 sm:py-28 lg:py-36">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-[var(--brand-accent-text)] mb-4">
          404 · Page Not Found
        </p>
        <h1 className="font-serif text-[2.3rem] sm:text-[3.75rem] leading-[1.08] text-[var(--brand-primary)]">
          We couldn’t find that page.
        </h1>
        <p className="mt-5 text-[15.5px] sm:text-[16px] leading-[1.7] text-[var(--brand-ink-muted)]">
          The link may have moved or been mistyped. Return to our homepage or explore admissions.
        </p>
        <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
          <Button to="/" variant="primary" size="md" className="w-full sm:w-auto">
            Return Home
          </Button>
          <Button to="/contact" variant="outline-dark" size="md" className="w-full sm:w-auto">
            Contact Office
          </Button>
        </div>
      </div>
    </section>
  );
};
