import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  image?: string;
  imageAlt?: string;
}

/**
 * Consistent editorial header for interior pages.
 * Keeps typography calm, spacious, and grounded in deep forest green with optional photography.
 */
export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  description,
  breadcrumb,
  image,
  imageAlt,
}) => {
  return (
    <section className="relative bg-[var(--brand-primary)] text-[#F7F6F0] overflow-hidden">
      {image && (
        <div className="absolute inset-0">
          <img
            src={image}
            alt={imageAlt || ''}
            className="w-full h-full object-cover object-center opacity-28"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102922]/92 via-[#183B32]/82 to-[#183B32]/58" />
        </div>
      )}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-24 lg:pb-28">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] tracking-[0.06em] text-[#C8CFC9] mb-5 sm:mb-8">
          <Link to="/" className="hover:text-white transition-colors py-1">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
          <span className="text-[#F7F6F0] truncate">{breadcrumb}</span>
        </nav>

        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-3.5 sm:mb-4 text-[11px] sm:text-[11.5px] font-medium uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#C8B282]">
            <span className="inline-block w-6 sm:w-7 h-px bg-[#C8B282] shrink-0" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="font-serif text-[2.15rem] sm:text-[3.4rem] lg:text-[4rem] leading-[1.08] sm:leading-[1.06] font-medium text-[#F7F6F0]">
            {title}
          </h1>
          <p className="mt-4 sm:mt-6 text-[15px] sm:text-[17.5px] leading-[1.68] sm:leading-[1.7] text-[#E0E4DF] max-w-[60ch]">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};
