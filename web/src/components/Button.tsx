import clsx from 'clsx';
import type { ComponentProps } from 'react';
import { Spinner } from './Spinner';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'light'
  | 'dark'
  | 'outline'
  | 'outline-dark'
  | 'ghost';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'key' | 'icon-sm' | 'icon';

export type ButtonProps = ComponentProps<'button'> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
};

export const Button = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className,
  children,
  ...props
}: ButtonProps) => {
  const isIcon = size === 'icon' || size === 'icon-sm';

  return (
    <button
      type="button"
      className={clsx(
        'flex items-center justify-center gap-2 whitespace-nowrap',
        'transition duration-75 enabled:active:translate-y-0.5',
        'focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current',
        buttonVariantClass[variant][disabled ? 'disabled' : 'enabled'],
        buttonSizeClass[size],
        className,
      )}
      {...props}
      disabled={disabled || loading}
      aria-busy={loading}
    >
      {loading && <Spinner />}
      {!(loading && isIcon) && children}
    </button>
  );
};

// Przy loading przycisk jest zablokowany, ale zostaje przy klasach enabled.
const buttonVariantClass = {
  primary: {
    enabled: [
      'bg-accent text-on-accent [clip-path:polygon(0_0,100%_0,100%_calc(100%_-_18px),calc(100%_-_18px)_100%,0_100%)]',
      'enabled:hover:bg-accent-hover enabled:active:bg-accent-press',
    ],
    disabled: 'bg-surface-paper-dim text-on-paper-disabled',
  },
  secondary: {
    enabled: [
      'border-t-2 border-edge-key bg-surface-key text-primary',
      'enabled:hover:bg-surface-key-hover enabled:active:bg-surface-key-press',
    ],
    disabled: 'border-t-2 border-edge-key bg-surface-body text-disabled',
  },
  light: {
    enabled: [
      'bg-surface-paper text-on-paper',
      'enabled:hover:bg-surface-paper-hover enabled:active:bg-surface-paper-dim',
    ],
    disabled: 'bg-surface-paper-dim text-on-paper-disabled',
  },
  dark: {
    enabled: [
      'bg-surface-well text-primary',
      'enabled:hover:bg-surface-key enabled:active:bg-surface-key-press',
    ],
    disabled: 'bg-surface-body text-disabled',
  },
  outline: {
    enabled: [
      'border-2 border-edge-key text-primary',
      'enabled:hover:bg-current/10 enabled:active:bg-current/25',
    ],
    disabled: 'border-2 border-surface-key-press text-disabled',
  },
  'outline-dark': {
    enabled: [
      'border-2 border-on-paper text-on-paper',
      'enabled:hover:bg-current/10 enabled:active:bg-current/25',
    ],
    disabled: 'border-2 border-surface-paper-dim text-placeholder',
  },
  ghost: {
    enabled: [
      'bg-transparent',
      'enabled:hover:bg-current/10 enabled:active:bg-current/25',
    ],
    disabled: 'bg-transparent opacity-50',
  },
};

const buttonSizeClass = {
  xs: 'min-h-11 px-3 font-sans text-body-strong',
  sm: 'min-h-12 px-4 font-sans text-body-strong',
  md: 'min-h-14 px-4 font-display text-title-md',
  lg: 'min-h-17 px-6 font-display text-title-md',
  key: 'min-h-14 px-3 font-display text-title-lg',
  'icon-sm': 'w-12 h-12 shrink-0 font-display text-title-md',
  icon: 'w-14 h-14 shrink-0 font-display text-title-md',
};
