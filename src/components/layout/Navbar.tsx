import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { MapPin, Phone, Menu, X } from 'lucide-react';
import { schoolConfig } from '../../config/schoolConfig';
import { SchoolCrest } from '../ui/SchoolCrest';
import { Button } from '../ui/Button';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Academics', to: '/academics' },
  { label: 'Admissions', to: '/admissions' },
  { label: 'Student Life', to: '/student-life' },
  { label: 'News & Events', to: '/news' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full max-w-full transition-shadow duration-200 ${
          scrolled ? 'shadow-[0_1px_16px_rgba(24,59,50,0.08)]' : ''
        }`}
      >
        {/* Slim Utility Bar */}
        <div className="bg-[var(--brand-primary-dark)] text-[#DCDFD9] text-[11.5px] sm:text-[12px]">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-10 h-9 flex items-center justify-between gap-2.5 sm:gap-4 min-w-0">
            <div className="flex items-center gap-4 sm:gap-5 min-w-0 flex-1">
              <span className="hidden sm:inline-flex items-center gap-1.5 truncate">
                <MapPin className="w-3.5 h-3.5 text-[var(--brand-accent)] shrink-0" />
                <span className="truncate">
                  Karen, {schoolConfig.contact.city}, {schoolConfig.contact.country}
                </span>
              </span>
              <a
                href={schoolConfig.contact.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors min-w-0 truncate py-1"
              >
                <Phone className="w-3 h-3 text-[var(--brand-accent)] shrink-0" />
                <span className="truncate">{schoolConfig.contact.phoneDisplay}</span>
              </a>
            </div>

            <div className="flex items-center gap-5 shrink-0">
              <span className="hidden lg:inline text-[#B4BEB7] text-[11px] uppercase tracking-[0.12em]">
                Parent Resources:
              </span>
              <div className="hidden md:flex items-center gap-4">
                {schoolConfig.parentResources.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="hover:text-white transition-colors whitespace-nowrap"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <Link
                to="/admissions#enquiry"
                className="md:hidden text-[10.5px] uppercase tracking-[0.12em] text-[#D7C499] whitespace-nowrap py-1"
              >
                Admissions
              </Link>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="bg-[var(--brand-surface)] border-b border-[var(--brand-rule)]">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-10 h-[64px] sm:h-[76px] flex items-center justify-between gap-2.5 sm:gap-6 min-w-0">
            <Link to="/" className="flex items-center gap-2 sm:gap-3 flex-1 xl:flex-none min-w-0 overflow-hidden group">
              <SchoolCrest className="w-7 h-8 sm:w-9 sm:h-10 shrink-0 transition-transform duration-300 group-hover:scale-[1.03]" />
              <div className="flex flex-col leading-none min-w-0">
                <span className="font-serif text-[1.2rem] min-[390px]:text-[1.28rem] sm:text-[1.45rem] font-semibold tracking-[-0.01em] text-[var(--brand-primary)] truncate">
                  {schoolConfig.name}
                </span>
                <span className="mt-0.5 sm:mt-1 text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[var(--brand-ink-muted)] truncate">
                  Template Showcase
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-5 2xl:gap-7 shrink-0">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative py-1 text-[13px] whitespace-nowrap transition-colors ${
                      isActive
                        ? 'text-[var(--brand-primary)] font-medium after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[var(--brand-accent)]'
                        : 'text-[var(--brand-ink-muted)] hover:text-[var(--brand-primary)]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Tablet/Desktop CTA + Hamburger */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <Button to="/admissions#enquiry" variant="primary" size="sm" className="hidden sm:inline-flex shrink-0">
                Apply Now
              </Button>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                className="xl:hidden shrink-0 w-11 h-11 flex items-center justify-center border border-[var(--brand-rule)] bg-[var(--brand-surface)] text-[var(--brand-primary)] hover:bg-[var(--brand-surface-alt)] transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer (rendered outside sticky header for Samsung Internet & Safari reliability) */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="absolute inset-0 bg-[#102922]/55"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 h-[100dvh] w-full max-w-[340px] sm:max-w-sm bg-[var(--brand-surface)] flex flex-col justify-between overflow-y-auto shadow-2xl">
            <div>
              <div className="px-4 sm:px-5 h-[64px] sm:h-[76px] flex items-center justify-between gap-3 border-b border-[var(--brand-rule)]">
                <Link to="/" className="flex items-center gap-2.5 min-w-0 flex-1" onClick={() => setMobileOpen(false)}>
                  <SchoolCrest className="w-7 h-8 shrink-0" />
                  <span className="font-serif text-[1.25rem] sm:text-[1.3rem] font-semibold text-[var(--brand-primary)] truncate">
                    {schoolConfig.name}
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="shrink-0 w-11 h-11 flex items-center justify-center border border-[var(--brand-rule)] text-[var(--brand-primary)] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="px-5 py-3 flex flex-col" aria-label="Mobile navigation">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `py-3.5 border-b border-[var(--brand-rule)] font-serif text-[1.35rem] leading-none transition-colors ${
                        isActive ? 'text-[var(--brand-primary)] font-medium' : 'text-[var(--brand-ink)]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              <div className="px-5 py-5 space-y-2.5">
                <Button to="/admissions#enquiry" variant="primary" size="md" className="w-full">
                  Apply Now
                </Button>
                <Button to="/admissions#visit" variant="outline-dark" size="md" className="w-full">
                  Book a School Visit
                </Button>
              </div>
            </div>

            <div className="bg-[var(--brand-primary)] text-[#E2E6E1] px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-[13px] space-y-3">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#C8B282]">Parent Resources</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {schoolConfig.parentResources.map((item) => (
                  <Link key={item.label} to={item.to} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="pt-3 border-t border-white/15 space-y-1 text-[12.5px] text-[#CFD5D0]">
                <p>{schoolConfig.contact.phoneDisplay}</p>
                <p className="break-all">{schoolConfig.contact.admissionsEmail}</p>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
