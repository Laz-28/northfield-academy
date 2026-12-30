import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle, Mail } from 'lucide-react';
import { schoolConfig } from '../../config/schoolConfig';
import { Button } from '../ui/Button';

export type EnquiryMode = 'visit' | 'contact';

interface EnquiryFormProps {
  mode: EnquiryMode;
  idPrefix?: string;
}

interface FormValues {
  parentName: string;
  email: string;
  phone: string;
  childStage: string;
  preferredDate: string;
  subject: string;
  message: string;
}

const initialValues: FormValues = {
  parentName: '',
  email: '',
  phone: '',
  childStage: '',
  preferredDate: '',
  subject: 'General Enquiry',
  message: '',
};

/**
 * Validated frontend enquiry form with NO fake submission claim.
 * When schoolConfig.integrations.formEndpoint is null (template demo mode),
 * it validates inputs and displays a clear integration handoff notice instead
 * of pretending an email or booking was sent.
 */
export const EnquiryForm: React.FC<EnquiryFormProps> = ({ mode, idPrefix = mode }) => {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [validatedSnapshot, setValidatedSnapshot] = useState<FormValues | null>(null);
  const [submitState, setSubmitState] = useState<'idle' | 'demo-preview' | 'submitted' | 'error'>('idle');
  const [submitting, setSubmitting] = useState(false);

  const validate = (): Partial<Record<keyof FormValues, string>> => {
    const next: Partial<Record<keyof FormValues, string>> = {};
    if (!values.parentName.trim() || values.parentName.trim().length < 2) {
      next.parentName = 'Please enter your full name.';
    }
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.phone.trim() && !/^[+\d\s()-]{7,20}$/.test(values.phone.trim())) {
      next.phone = 'Please enter a valid phone number (e.g. +254 712 345 678).';
    }
    if (mode === 'visit' && !values.childStage) {
      next.childStage = 'Please select the prospective stage of entry.';
    }
    if (!values.message.trim() || values.message.trim().length < 12) {
      next.message = 'Please share a brief message (at least 12 characters).';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState !== 'idle') {
      setSubmitState('idle');
      setValidatedSnapshot(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState('idle');
      return;
    }

    setErrors({});
    const endpoint = schoolConfig.integrations.formEndpoint;

    // Template demo mode: do NOT simulate a fake successful server submission
    if (!endpoint) {
      setValidatedSnapshot({ ...values });
      setSubmitState('demo-preview');
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formType: mode, ...values }),
      });
      if (!res.ok) throw new Error('Request failed');
      setSubmitState('submitted');
      setValues(initialValues);
    } catch {
      setSubmitState('error');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (hasError?: boolean) =>
    `w-full min-h-[46px] bg-white border ${
      hasError ? 'border-[#9B3B32]' : 'border-[var(--brand-rule)]'
    } px-4 py-3 text-[16px] sm:text-[15px] text-[var(--brand-ink)] placeholder:text-[#666D68] focus:border-[var(--brand-primary)] focus:outline-none transition-colors`;

  const whatsappText = encodeURIComponent(
    mode === 'visit'
      ? `Hello ${schoolConfig.name}, I would like to enquire about arranging a school visit for ${
          values.childStage || 'my child'
        }.`
      : `Hello ${schoolConfig.name}, I have a general enquiry.`
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--brand-primary)] mb-2"
          >
            {mode === 'visit' ? 'Parent / Guardian Name *' : 'Your Name *'}
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            autoComplete="name"
            placeholder="e.g. Jane Wanjiku"
            value={values.parentName}
            onChange={(e) => handleChange('parentName', e.target.value)}
            className={inputClass(Boolean(errors.parentName))}
            aria-invalid={Boolean(errors.parentName)}
          />
          {errors.parentName && (
            <p className="mt-1.5 text-[12.5px] text-[#9B3B32]">{errors.parentName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--brand-primary)] mb-2"
          >
            Email Address *
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className={inputClass(Boolean(errors.email))}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="mt-1.5 text-[12.5px] text-[#9B3B32]">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="block text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--brand-primary)] mb-2"
          >
            Phone / WhatsApp (Optional)
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            autoComplete="tel"
            placeholder="+254 7XX XXX XXX"
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            className={inputClass(Boolean(errors.phone))}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <p className="mt-1.5 text-[12.5px] text-[#9B3B32]">{errors.phone}</p>}
        </div>

        {mode === 'visit' ? (
          <div>
            <label
              htmlFor={`${idPrefix}-stage`}
              className="block text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--brand-primary)] mb-2"
            >
              Prospective Stage *
            </label>
            <select
              id={`${idPrefix}-stage`}
              value={values.childStage}
              onChange={(e) => handleChange('childStage', e.target.value)}
              className={inputClass(Boolean(errors.childStage))}
              aria-invalid={Boolean(errors.childStage)}
            >
              <option value="">Select a school stage…</option>
              {schoolConfig.educationalLevels.map((level) => (
                <option key={level.id} value={level.label}>
                  {level.label} ({level.grades})
                </option>
              ))}
              <option value="Multiple Children / Unsure">Multiple Children / Unsure</option>
            </select>
            {errors.childStage && (
              <p className="mt-1.5 text-[12.5px] text-[#9B3B32]">{errors.childStage}</p>
            )}
          </div>
        ) : (
          <div>
            <label
              htmlFor={`${idPrefix}-subject`}
              className="block text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--brand-primary)] mb-2"
            >
              Topic
            </label>
            <select
              id={`${idPrefix}-subject`}
              value={values.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              className={inputClass(false)}
            >
              <option value="General Enquiry">General Enquiry</option>
              <option value="Admissions & School Tour">Admissions &amp; School Tour</option>
              <option value="Academics & Curriculum">Academics &amp; Curriculum</option>
              <option value="Parent Communication">Parent Communication</option>
              <option value="Careers">Careers</option>
            </select>
          </div>
        )}
      </div>

      {mode === 'visit' && (
        <div>
          <label
            htmlFor={`${idPrefix}-date`}
            className="block text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--brand-primary)] mb-2"
          >
            Preferred Morning to Visit (Optional)
          </label>
          <input
            id={`${idPrefix}-date`}
            type="date"
            value={values.preferredDate}
            onChange={(e) => handleChange('preferredDate', e.target.value)}
            className={inputClass(false)}
          />
        </div>
      )}

      <div>
        <label
          htmlFor={`${idPrefix}-message`}
          className="block text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--brand-primary)] mb-2"
        >
          Message / Questions *
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows={5}
          placeholder={
            mode === 'visit'
              ? 'Tell us a little about your child’s current grade, preferred term of entry, or anything you would like to see on your visit.'
              : 'How may our school office assist you?'
          }
          value={values.message}
          onChange={(e) => handleChange('message', e.target.value)}
          className={inputClass(Boolean(errors.message))}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <p className="mt-1.5 text-[12.5px] text-[#9B3B32]">{errors.message}</p>}
      </div>

      {/* Explicit Demo Notice (no fake submission) */}
      {submitState === 'demo-preview' && validatedSnapshot && (
        <div
          role="status"
          className="border border-[var(--brand-accent)] bg-[#FBF9F2] p-5 text-[14px] leading-[1.65] text-[var(--brand-ink)]"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#8D713B] shrink-0 mt-0.5" />
            <div className="space-y-2">
              <p className="font-medium text-[var(--brand-primary)]">
                Validation passed — no message has been sent (demo mode)
              </p>
              <p className="text-[var(--brand-ink-muted)]">
                This website template is running without a live backend. To enable real enquiries,
                configure <code className="px-1.5 py-0.5 bg-[var(--brand-surface-alt)] text-[12.5px]">integrations.formEndpoint</code> in{' '}
                <code className="px-1.5 py-0.5 bg-[var(--brand-surface-alt)] text-[12.5px]">src/config/schoolConfig.ts</code> (e.g.
                Formspree, Resend API route, Netlify Forms, or your school CRM).
              </p>
              <div className="pt-2 border-t border-[var(--brand-rule)] text-[13px] space-y-1 text-[var(--brand-ink-muted)]">
                <p>
                  <strong className="text-[var(--brand-ink)]">Captured preview:</strong>{' '}
                  {validatedSnapshot.parentName} · {validatedSnapshot.email}
                  {validatedSnapshot.childStage ? ` · ${validatedSnapshot.childStage}` : ''}
                </p>
              </div>
              <div className="pt-2 flex flex-wrap gap-4">
                <a
                  href={`mailto:${
                    mode === 'visit'
                      ? schoolConfig.contact.admissionsEmail
                      : schoolConfig.contact.generalEmail
                  }?subject=${encodeURIComponent(
                    `${schoolConfig.name} ${mode === 'visit' ? 'Visit Enquiry' : values.subject}`
                  )}&body=${encodeURIComponent(
                    `Name: ${validatedSnapshot.parentName}\nEmail: ${validatedSnapshot.email}\nPhone: ${validatedSnapshot.phone}\nStage: ${validatedSnapshot.childStage}\n\n${validatedSnapshot.message}`
                  )}`}
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-medium uppercase tracking-[0.08em] text-[var(--brand-primary)] hover:underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Open in Email Client</span>
                </a>
                <a
                  href={`https://wa.me/${schoolConfig.contact.whatsappNumber}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-medium uppercase tracking-[0.08em] text-[var(--brand-primary)] hover:underline"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Enquire via WhatsApp (Placeholder)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {submitState === 'submitted' && (
        <div
          role="status"
          className="border border-[var(--brand-primary)] bg-[#EEF2EF] p-5 flex items-start gap-3 text-[14px]"
        >
          <CheckCircle2 className="w-5 h-5 text-[var(--brand-primary)] shrink-0 mt-0.5" />
          <p className="text-[var(--brand-primary)]">
            Thank you. Your enquiry has been transmitted to our configured school endpoint.
          </p>
        </div>
      )}

      {submitState === 'error' && (
        <div
          role="alert"
          className="border border-[#9B3B32] bg-[#FAF2F1] p-5 flex items-start gap-3 text-[14px] text-[#7D2E27]"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <p>
            Unable to send your enquiry to the configured endpoint right now. Please try again or
            contact the school office directly by phone or email.
          </p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4 pt-2">
        <Button type="submit" variant="primary" size="lg" disabled={submitting} className="w-full sm:w-auto">
          {submitting
            ? 'Sending…'
            : mode === 'visit'
            ? 'Validate Visit Enquiry'
            : 'Validate Message'}
        </Button>
        <p className="text-[12.5px] text-[var(--brand-ink-muted)] leading-snug">
          Frontend template mode: validates inputs locally; connect an API endpoint for live delivery.
        </p>
      </div>
    </form>
  );
};
