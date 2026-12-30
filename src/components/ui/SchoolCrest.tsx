import React from 'react';
import { schoolConfig } from '../../config/schoolConfig';

interface SchoolCrestProps {
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * Clean, timeless geometric shield emblem for the fictional demo school.
 * Automatically swaps to a custom image when schoolConfig.logoImageUrl is set.
 */
export const SchoolCrest: React.FC<SchoolCrestProps> = ({ variant = 'dark', className = 'w-10 h-10' }) => {
  if (schoolConfig.logoImageUrl) {
    return (
      <img
        src={schoolConfig.logoImageUrl}
        alt={`${schoolConfig.name} crest`}
        className={`${className} object-contain`}
      />
    );
  }

  const stroke = variant === 'light' ? 'var(--brand-surface, #F7F6F0)' : 'var(--brand-primary, #183B32)';
  const accent = 'var(--brand-accent, #B69A62)';

  return (
    <svg
      viewBox="0 0 44 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M22 2L40 8.5V23.5C40 34.8 31.8 42.4 22 46C12.2 42.4 4 34.8 4 23.5V8.5L22 2Z"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <path
        d="M22 6L36 11V23C36 31.8 29.6 38.2 22 41.2C14.4 38.2 8 31.8 8 23V11L22 6Z"
        stroke={accent}
        strokeWidth="1"
      />
      <line x1="22" y1="12" x2="22" y2="34" stroke={stroke} strokeWidth="1.1" opacity="0.55" />
      <path d="M13 20C16 20 19 21 22 23.5C25 21 28 20 31 20" stroke={stroke} strokeWidth="1.4" />
      <path d="M13 26.5C16 26.5 19 27.5 22 30C25 27.5 28 26.5 31 26.5" stroke={stroke} strokeWidth="1.4" />
      <circle cx="22" cy="14.5" r="2" fill={accent} />
    </svg>
  );
};
