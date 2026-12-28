import { Button } from './Button';
import { Spinner } from './Spinner';

export type StateMessageProps = {
  kind?: 'empty' | 'loading' | 'error';
  title: string;
  text?: string;
  action?: string;
  onAction?: () => void;
};

export const StateMessage = ({
  kind = 'empty',
  title,
  text,
  action,
  onAction,
}: StateMessageProps) => {
  return (
    <div
      role={kind === 'error' ? 'alert' : 'status'}
      className="flex-1 px-6 py-10 flex flex-col items-center justify-center gap-3 text-center"
    >
      {kind === 'loading' && <Spinner size="lg" />}
      <p className="font-display text-title-md">{title}</p>
      {text && <p className="text-secondary font-sans text-body">{text}</p>}
      {action && onAction && (
        <Button variant="light" onClick={onAction}>
          {action}
        </Button>
      )}
    </div>
  );
};
