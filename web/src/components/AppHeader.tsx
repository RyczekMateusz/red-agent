import clsx from 'clsx';
import { Button } from './Button';

export type AppHeaderProps = {
  title: string;
  rightText?: string;
  onBack?: () => void;
};

export const AppHeader = ({ title, rightText, onBack }: AppHeaderProps) => {
  return (
    <header className="h-14 flex gap-2 justify-between items-center pr-4 bg-surface-body text-primary">
      <div
        className={clsx(
          'flex gap-2 flex-1 min-w-0 items-center',
          !onBack && 'pl-4',
        )}
      >
        {onBack && (
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Wstecz"
            onClick={onBack}
          >
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
            >
              <path d="M15 3l-9 9 9 9"></path>
            </svg>
          </Button>
        )}
        <span className="font-display text-title-md truncate py-1">
          {title}
        </span>
      </div>
      {rightText && (
        <span className="font-display text-title-md shrink-0 whitespace-nowrap">
          {rightText}
        </span>
      )}
    </header>
  );
};
