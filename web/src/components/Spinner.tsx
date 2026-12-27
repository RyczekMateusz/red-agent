import clsx from 'clsx';

export type SpinnerSize = 'sm' | 'lg';

export type SpinnerProps = {
  size?: SpinnerSize;
};

export const Spinner = ({ size = 'sm' }: SpinnerProps) => {
  return (
    <span
      aria-hidden="true"
      className={clsx(
        'block shrink-0 rounded-full border-3 border-current border-t-transparent animate-spin',
        spinnerSizeClass[size],
      )}
    />
  );
};

const spinnerSizeClass = {
  sm: 'w-5 h-5',
  lg: 'w-10 h-10',
};
