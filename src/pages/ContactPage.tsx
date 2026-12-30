import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { schoolConfig } from '../config/schoolConfig';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { EnquiryForm } from '../components/forms/EnquiryForm';
import { Button } from '../components/ui/Button';

export const ContactPage: React.FC = () => {
  const whatsappHref = `https://wa.me/${schoolConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${schoolConfig.name}, I would like to make an enquiry.`
  )}`;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We would be pleased to hear from you."
        description="Reach the school office or Admissions Desk for enquiries, parent information, or to schedule a visit. Sample contact details are displayed for template demonstration."
        breadcrumb="Contact"
        image="/images/hero-campus-new.jpg"
        imageAlt="Main entrance and green lawn of Northfield Academy"
      />

      <section className="bg-[var(--brand-surface)] py-14 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-10">
            <SectionHeading
              eyebrow="School Office"
              title="Direct ways to connect."
            />

            <div className="space-y-6 border-t border-[var(--brand-rule)] pt-8 text-[15px]">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[var(--brand-accent)] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[var(--brand-primary)] mb-1">
                    Address (Placeholder)
                  </p>
                  <p className="text-[var(--brand-ink-muted)] leading-relaxed">
                    {schoolConfig.contact.addressLine1}
                    <br />
                    {schoolConfig.contact.addressLine2}
                    <br />
                    {schoolConfig.contact.city}, {schoolConfig.contact.country}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-[var(--brand-accent)] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[var(--brand-primary)] mb-1">
                    Telephone
                  </p>
                  <a
                    href={schoolConfig.contact.phoneHref}
                    className="text-[var(--brand-ink)] hover:text-[var(--brand-primary)] hover:underline"
                  >
                    {schoolConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-[var(--brand-accent)] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[var(--brand-primary)] mb-1">
                    Email
                  </p>
                  <div className="space-y-1">
                    <p>
                      <a
                        href={`mailto:${schoolConfig.contact.admissionsEmail}`}
                        className="text-[var(--brand-ink)] hover:text-[var(--brand-primary)] hover:underline break-all"
                      >
                        {schoolConfig.contact.admissionsEmail}
                      </a>{' '}
                      <span className="text-[12px] text-[var(--brand-ink-muted)]">(Admissions)</span>
                    </p>
                    <p>
                      <a
                        href={`mailto:${schoolConfig.contact.generalEmail}`}
                        className="text-[var(--brand-ink)] hover:text-[var(--brand-primary)] hover:underline break-all"
                      >
                        {schoolConfig.contact.generalEmail}
                      </a>{' '}
                      <span className="text-[12px] text-[var(--brand-ink-muted)]">(Office)</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-[var(--brand-accent)] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[var(--brand-primary)] mb-1">
                    Office Hours
                  </p>
                  <p className="text-[var(--brand-ink-muted)]">{schoolConfig.contact.officeHours}</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Button to={whatsappHref} external variant="primary" size="md" className="w-full sm:w-auto">
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Enquiry (Placeholder)</span>
              </Button>
              <p className="mt-2.5 text-[12px] text-[var(--brand-ink-muted)]">
                Update <code className="text-[11.5px]">contact.whatsappNumber</code> in{' '}
                <code className="text-[11.5px]">schoolConfig.ts</code> with the school’s verified number.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white border border-[var(--brand-rule)] p-5 sm:p-10">
            <h2 className="font-serif text-[1.75rem] sm:text-[2rem] text-[var(--brand-primary)] mb-2">
              Send an enquiry
            </h2>
            <p className="text-[14.5px] text-[var(--brand-ink-muted)] mb-6 sm:mb-8">
              Validated frontend contact form ready to connect to your school’s mail or CRM service.
            </p>
            <EnquiryForm mode="contact" idPrefix="contact-page" />
          </div>
        </div>
      </section>

      {/* Location Map Placeholder */}
      <section className="bg-[var(--brand-surface-alt)] border-t border-[var(--brand-rule)] py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          {schoolConfig.integrations.mapEmbedUrl ? (
            <iframe
              title={`${schoolConfig.name} campus map`}
              src={schoolConfig.integrations.mapEmbedUrl}
              className="w-full h-[280px] sm:h-[380px] border border-[var(--brand-rule)]"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-[260px] sm:h-[380px] border border-[var(--brand-rule)] bg-[#EAE7DD] flex flex-col items-center justify-center p-6 sm:p-8 text-center">
              <div className="w-12 h-12 rounded-full border border-[var(--brand-primary)] flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5 text-[var(--brand-primary)]" />
              </div>
              <p className="font-serif text-[1.75rem] text-[var(--brand-primary)]">
                Interactive Map Placeholder
              </p>
              <p className="mt-2 text-[14.5px] text-[var(--brand-ink-muted)] max-w-md">
                {schoolConfig.contact.mapCoordinatesLabel}. Paste a Google Maps embed URL into{' '}
                <code className="px-1 py-0.5 bg-white text-[12.5px]">integrations.mapEmbedUrl</code>{' '}
                in <code className="px-1 py-0.5 bg-white text-[12.5px]">src/config/schoolConfig.ts</code>{' '}
                to render the live map.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
