import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';
import { schoolConfig } from '../../config/schoolConfig';
import { SchoolCrest } from '../ui/SchoolCrest';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--brand-primary-dark)] text-[#E4E7E2]">
      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <SchoolCrest variant="light" className="w-10 h-11" />
              <div className="flex flex-col leading-none">
                <span className="font-serif text-[1.6rem] font-medium text-[#F7F6F0]">
                  {schoolConfig.name}
                </span>
                <span className="mt-1 text-[10.5px] uppercase tracking-[0.18em] text-[#C8B282]">
                  {schoolConfig.foundedLabel}
                </span>
              </div>
            </Link>
            <p className="text-[14.5px] leading-[1.7] text-[#C4CCC6] max-w-sm">
              A warm, academically confident learning community where curiosity is encouraged,
              character is formed, and every learner is known by name.
            </p>
            <div className="pt-2 border-t border-white/10 max-w-sm">
              <p className="text-[11.5px] leading-[1.6] text-[#B8C2BA]">
                Template Notice: {schoolConfig.demoNotice}
              </p>
            </div>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="font-sans text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#C8B282] mb-5">
              Explore
            </h3>
            <ul className="space-y-3 text-[14px] text-[#CFD6D0]">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Academics', to: '/academics' },
                { label: 'Student Life', to: '/student-life' },
                { label: 'News & Events', to: '/news' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Admissions Column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#C8B282] mb-5">
              Admissions
            </h3>
            <ul className="space-y-3 text-[14px] text-[#CFD6D0]">
              {[
                { label: 'Admissions Journey', to: '/admissions' },
                { label: 'Requirements', to: '/admissions#requirements' },
                { label: 'Book a Visit', to: '/admissions#enquiry' },
                { label: 'Admissions FAQs', to: '/admissions#faqs' },
                { label: 'Curriculum Overview', to: '/academics#curriculum' },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#C8B282] mb-5">
              Contact & Visit
            </h3>
            <ul className="space-y-4 text-[14px] text-[#CFD6D0]">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C8B282] mt-0.5 shrink-0" />
                <span>
                  {schoolConfig.contact.addressLine1}
                  <br />
                  {schoolConfig.contact.addressLine2}
                  <br />
                  {schoolConfig.contact.city}, {schoolConfig.contact.country}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C8B282] shrink-0" />
                <a href={schoolConfig.contact.phoneHref} className="hover:text-white transition-colors">
                  {schoolConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C8B282] shrink-0" />
                <a
                  href={`mailto:${schoolConfig.contact.admissionsEmail}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {schoolConfig.contact.admissionsEmail}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
              {schoolConfig.social.map((s) => (
                <a
                  key={s.platform}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[12px] tracking-[0.04em] text-[#B8C2BA] hover:text-white transition-colors"
                >
                  <span>{s.platform}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-70" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-[12px] sm:text-[12.5px] text-[#B8C2BA]">
          <p>
            © {year} {schoolConfig.name} (Fictional Template Demonstration). All placeholder details
            replaceable via configuration.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Accessibility & Enquiries
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
