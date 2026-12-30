import React from 'react';
import { Phone, Mail, Clock } from 'lucide-react';
import { schoolConfig } from '../config/schoolConfig';
import { admissionsSteps, admissionRequirements, admissionsFaqs } from '../data/admissionsData';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Accordion } from '../components/ui/Accordion';
import { EnquiryForm } from '../components/forms/EnquiryForm';

export const AdmissionsPage: React.FC = () => {
  return (
    <>
      <PageHero
        eyebrow="Admissions"
        title="A clear, welcoming pathway for prospective families."
        description="Whether you are exploring Early Years or Senior Secondary, we aim to make every conversation with our Admissions Office calm, transparent, and personal."
        breadcrumb="Admissions"
        image="/images/campus-hero.jpg"
        imageAlt="Green school lawn leading to academic hall"
      />

      {/* 5-Step Admissions Journey */}
      <section className="bg-[var(--brand-surface)] py-14 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Admissions Journey"
            title="Five calm steps from first enquiry to enrolment."
          />

          <div className="mt-14 border-t border-[var(--brand-rule)]">
            {admissionsSteps.map((s) => (
              <div
                key={s.step}
                className="py-8 border-b border-[var(--brand-rule)] grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <span className="md:col-span-2 font-serif text-[2.2rem] leading-none text-[var(--brand-accent-text)]">
                  {s.step}
                </span>
                <h3 className="md:col-span-4 font-serif text-[1.9rem] leading-[1.15] text-[var(--brand-primary)]">
                  {s.title}
                </h3>
                <p className="md:col-span-6 text-[15.5px] leading-[1.75] text-[var(--brand-ink-muted)]">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements & Application Notes */}
      <section id="requirements" className="scroll-mt-24 bg-white py-14 sm:py-20 lg:py-28 border-y border-[var(--brand-rule)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Requirements & Guidance"
            title="Preparing your application."
          />

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {admissionRequirements.map((group) => (
              <div key={group.heading} className="space-y-6">
                <h3 className="font-serif text-[1.9rem] text-[var(--brand-primary)] pb-3 border-b border-[var(--brand-rule)]">
                  {group.heading}
                </h3>
                <ul className="space-y-4">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] leading-[1.68] text-[var(--brand-ink)]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-accent)] shrink-0 mt-2.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[var(--brand-surface-alt)] border-l-2 border-[var(--brand-accent)] p-6 text-[14.5px] leading-[1.7] text-[var(--brand-ink-muted)] max-w-4xl">
            <strong className="text-[var(--brand-primary)] font-medium">Tuition &amp; Fee Schedule Note:</strong>{' '}
            {schoolConfig.admissions.feeScheduleNote}
          </div>
        </div>
      </section>

      {/* Visit Enquiry Form */}
      <section id="enquiry" className="scroll-mt-24 bg-[var(--brand-surface)] py-14 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
          <div id="visit" className="lg:col-span-5 scroll-mt-28">
            <SectionHeading
              eyebrow="Arrange a Visit"
              title="Enquire or book a campus walk."
              description="Fill out this validated enquiry form to preview how prospective families connect with Admissions. No backend is connected in this demo."
            />

            <div className="mt-10 space-y-5 border-t border-[var(--brand-rule)] pt-8 text-[14.5px] text-[var(--brand-ink-muted)]">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[var(--brand-accent)] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[var(--brand-primary)]">Admissions Desk</p>
                  <a href={schoolConfig.contact.phoneHref} className="hover:underline">
                    {schoolConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[var(--brand-accent)] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[var(--brand-primary)]">Email</p>
                  <a
                    href={`mailto:${schoolConfig.contact.admissionsEmail}`}
                    className="hover:underline break-all"
                  >
                    {schoolConfig.contact.admissionsEmail}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[var(--brand-accent)] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[var(--brand-primary)]">Office Hours</p>
                  <p>{schoolConfig.contact.officeHours}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[var(--brand-rule)] p-5 sm:p-10">
            <EnquiryForm mode="visit" idPrefix="admissions-visit" />
          </div>
        </div>
      </section>

      {/* FAQs Accordion */}
      <section id="faqs" className="scroll-mt-24 bg-white py-14 sm:py-20 lg:py-28 border-t border-[var(--brand-rule)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Helpful answers for parents."
            align="center"
            className="mb-14"
          />
          <Accordion items={admissionsFaqs} />
        </div>
      </section>
    </>
  );
};
