import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[#008B99] text-white hover:bg-[#006D79] shadow-sm shadow-[#008B99]/15 border border-transparent',
  secondary:
    'bg-white text-[#102F3D] border border-[#DFE6E3] hover:border-[#008B99]/50 hover:text-[#006D79] shadow-xs',
  ghost:
    'bg-transparent text-[#006D79] hover:bg-[#E3F1EF]/60 border border-transparent',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs min-h-[38px]',
  md: 'px-5 py-2.5 text-sm min-h-[44px]',
  lg: 'px-6 py-3 text-[15px] min-h-[48px]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const classes = [
    'inline-flex items-center justify-center gap-2.5 rounded-full font-medium',
    'whitespace-nowrap shrink-0 cursor-pointer select-none',
    'transition-all duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B99]',
    'disabled:opacity-55 disabled:pointer-events-none',
    variantStyles[variant],
    sizeStyles[size],
    className,
  ].join(' ');

  if ('href' in props && props.href !== undefined) {
    const { href, ...anchorProps } = props;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = props as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
