import clsx from 'clsx';
import type { ComponentProps } from 'react';

type TextareaProps = ComponentProps<'textarea'> & {
  invalid?: boolean;
};

export const Textarea = ({
  invalid = false,
  className,
  ...props
}: TextareaProps) => {
  return (
    <textarea
      aria-invalid={invalid}
      className={clsx(
        'block min-h-18 px-4 py-3 bg-surface-paper text-on-paper font-sans text-body-lg resize-none w-full h-32',
        'focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current',
        'aria-invalid:inset-ring-4 aria-invalid:inset-ring-warning',
        'disabled:bg-surface-paper-dim disabled:text-on-paper-disabled',
        'placeholder:text-placeholder',
        className,
      )}
      {...props}
    />
  );
};
