import clsx from 'clsx';
import type { PropsWithChildren } from 'react';
import { Button } from './Button';
import { WarningIcon } from './icons';

type NoticeProps = {
  variant?: 'error' | 'info';
  action?: string;
  onAction?: () => void;
  className?: string;
};

export const Notice = ({
  variant = 'error',
  action,
  onAction,
  className,
  children,
}: PropsWithChildren<NoticeProps>) => {
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={clsx(
        'min-h-14 px-4 py-2 flex items-center gap-3 text-on-paper',
        variant === 'error' ? 'bg-warning' : 'bg-surface-paper',
        className,
      )}
    >
      {variant === 'error' && <WarningIcon className="shrink-0" />}
      <p className="flex-1 min-w-0 font-sans text-body">{children}</p>
      {action && onAction && (
        <Button variant="outline-dark" size="xs" onClick={onAction}>
          {action}
        </Button>
      )}
    </div>
  );
};
