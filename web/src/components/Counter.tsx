import clsx from 'clsx';
import { Button } from './Button';

type CounterProps = {
  label: string;
  value: number;
  maxValue: number;
  minValue?: number;
  onIncrement: () => void;
  onDecrement: () => void;
  pending: boolean;
};

export const Counter = ({
  label,
  value,
  maxValue,
  minValue = 0,
  onIncrement,
  onDecrement,
  pending,
}: CounterProps) => {
  return (
    <div className="w-full h-full p-3 flex flex-col justify-between gap-2 bg-surface-well text-primary">
      <div className="flex flex-col">
        <span className="text-secondary font-sans text-body">{label}</span>
        <span
          className={clsx(
            'font-display text-number-lg',
            value < 0 && 'text-warning',
          )}
        >
          {value}/{maxValue}
        </span>
      </div>

      <div className="flex gap-1">
        <Button
          variant="secondary"
          disabled={pending || value <= minValue}
          className="flex-1"
          onClick={onDecrement}
        >
          -
        </Button>
        <Button
          variant="secondary"
          disabled={pending || value === maxValue}
          className="flex-1"
          onClick={onIncrement}
        >
          +
        </Button>
      </div>
    </div>
  );
};
