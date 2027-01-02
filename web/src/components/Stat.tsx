import clsx from 'clsx';

type StatProps = {
  label: string;
  value: string | number;
  size?: 'md' | 'xl';
  className?: string;
};

export const Stat = ({ label, value, size = 'md', className }: StatProps) => {
  return (
    <div className={clsx('flex flex-col', className)}>
      <span className="font-sans text-body">{label}</span>
      <span
        className={clsx(
          'font-display',
          size === 'xl' ? 'text-title-xl' : 'text-title-md',
        )}
      >
        {value}
      </span>
    </div>
  );
};
