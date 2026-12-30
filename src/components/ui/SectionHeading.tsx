import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'dark',
  className = '',
  as: Tag = 'h2',
}) => {
  const isLight = tone === 'light';
  const alignClass = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <div className={`flex flex-col ${alignClass} max-w-2xl ${className}`}>
      {eyebrow && (
        <div
          className={`flex items-center gap-3 mb-4 text-[11.5px] font-medium uppercase tracking-[0.16em] ${
            isLight ? 'text-[#C8B282]' : 'text-[var(--brand-primary)]'
          }`}
        >
          <span
            className={`inline-block w-7 h-px ${isLight ? 'bg-[#C8B282]' : 'bg-[var(--brand-accent)]'}`}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
      )}
      <Tag
        className={`font-serif text-[1.85rem] sm:text-[2.6rem] lg:text-[3.05rem] leading-[1.1] sm:leading-[1.08] font-medium ${
          isLight ? 'text-[#F7F6F0]' : 'text-[var(--brand-primary)]'
        }`}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={`mt-4 sm:mt-5 text-[15px] sm:text-[16.5px] leading-[1.68] sm:leading-[1.7] max-w-[58ch] ${
            isLight ? 'text-[#DCE1DC]' : 'text-[var(--brand-ink-muted)]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};
