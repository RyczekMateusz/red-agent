import { Button } from './Button';

type CounterProps = {
  label: string;
  value: number;
  maxValue: number;
  onIncrement: () => void;
  onDecrement: () => void;
  pending: boolean;
};

export const Counter = ({
  label,
  value,
  maxValue,
  onIncrement,
  onDecrement,
  pending,
}: CounterProps) => {
  return (
    <div className="w-full h-full p-3 flex flex-col justify-between gap-2 bg-surface-well text-primary">
      <div className="flex flex-col">
        <span className="text-secondary font-sans text-body">{label}</span>
        <span className="font-display text-number-lg">
          {value}/{maxValue}
        </span>
      </div>

      <div className="flex gap-1">
        <Button
          variant="secondary"
          disabled={pending || value === 0}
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
