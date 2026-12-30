import React from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'outline-dark' | 'outline-light' | 'ivory';
type ButtonSize = 'sm' | 'md' | 'lg';

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

interface LinkButtonProps extends CommonProps {
  to: string;
  external?: boolean;
}

interface NativeButtonProps
  extends CommonProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> {
  to?: undefined;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--brand-primary)] text-white border border-[var(--brand-primary)] hover:bg-[var(--brand-primary-dark)] hover:border-[var(--brand-primary-dark)]',
  secondary:
    'bg-[var(--brand-accent)] text-[#18221E] border border-[var(--brand-accent)] hover:bg-[#A48850] hover:border-[#A48850]',
  ivory:
    'bg-[var(--brand-surface)] text-[var(--brand-primary)] border border-[var(--brand-surface)] hover:bg-white hover:border-white',
  'outline-dark':
    'bg-transparent text-[var(--brand-primary)] border border-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-white',
  'outline-light':
    'bg-transparent text-[var(--brand-surface)] border border-[#F7F6F0]/60 hover:bg-[var(--brand-surface)] hover:text-[var(--brand-primary)]',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-[12.5px] tracking-[0.06em]',
  md: 'min-h-[44px] px-6 py-3 text-[13px] tracking-[0.06em]',
  lg: 'min-h-[48px] px-6 sm:px-8 py-3.5 text-[13px] sm:text-[13.5px] tracking-[0.07em]',
};

const baseClasses =
  'inline-flex items-center justify-center gap-2 font-medium uppercase whitespace-nowrap transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

export const Button: React.FC<LinkButtonProps | NativeButtonProps> = (props) => {
  const { variant = 'primary', size = 'md', className = '', children } = props;
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if ('to' in props && props.to !== undefined) {
    if (props.external) {
      return (
        <a href={props.to} target="_blank" rel="noopener noreferrer" className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link to={props.to} className={classes}>
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, ...rest } = props as NativeButtonProps;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
};
