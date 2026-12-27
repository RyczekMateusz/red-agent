import clsx from 'clsx';
import type { ComponentProps } from 'react';

export type InputProps = Omit<ComponentProps<'input'>, 'size'> & {
  size?: 'sm' | 'md' | 'lg';
  invalid?: boolean;
};

export const Input = ({
  invalid = false,
  size = 'md',
  className,
  ...props
}: InputProps) => {
  return (
    <input
      aria-invalid={invalid}
      className={clsx(
        'min-w-0 placeholder:text-placeholder',
        'aria-invalid:inset-ring-4 aria-invalid:inset-ring-warning',
        'focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current',
        {
          sm: 'h-10 px-2 bg-surface-well text-primary font-display text-title-sm disabled:bg-surface-body disabled:text-disabled',
          md: 'h-14 px-4 bg-surface-paper text-on-paper font-sans text-body-lg disabled:bg-surface-paper-dim disabled:text-on-paper-disabled',
          lg: 'h-17 px-4 bg-surface-paper text-on-paper font-sans text-input-lg disabled:bg-surface-paper-dim disabled:text-on-paper-disabled',
        }[size],
        className,
      )}
      {...props}
    />
  );
};
