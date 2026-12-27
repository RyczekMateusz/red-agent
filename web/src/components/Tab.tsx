import clsx from 'clsx';
import type { ComponentProps } from 'react';

export type TabVariant = 'filter' | 'segment';

export type TabProps = ComponentProps<'button'> & {
  variant?: TabVariant;
  active?: boolean;
  dot?: boolean;
};

export const Tab = ({
  variant = 'filter',
  active = false,
  dot = false,
  className,
  children,
  ...props
}: TabProps) => {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={clsx(
        'flex items-center justify-center gap-2 px-4 whitespace-nowrap font-sans text-body-strong',
        'transition duration-75 enabled:active:translate-y-0.5',
        'focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current',
        tabVariantClass[variant][active ? 'active' : 'inactive'],
        className,
      )}
      {...props}
    >
      {children}
      {dot && (
        <span role="img" aria-label="Nowe" className="w-3 h-3 bg-accent" />
      )}
    </button>
  );
};

const activeStates =
  'enabled:hover:bg-surface-paper-hover enabled:active:bg-surface-paper-dim';

const tabVariantClass = {
  filter: {
    inactive: [
      'min-h-12 border-t-2 border-edge-key bg-surface-key text-primary',
      'enabled:hover:bg-surface-key-hover enabled:active:bg-surface-key-press',
    ],
    active: [
      'min-h-12 border-t-2 border-edge-active bg-surface-paper text-on-paper',
      activeStates,
    ],
  },
  segment: {
    inactive: [
      'min-h-14 bg-surface-well text-primary',
      'enabled:hover:bg-surface-body-hover enabled:active:bg-surface-key-press',
    ],
    active: ['min-h-14 bg-surface-paper text-on-paper', activeStates],
  },
};
