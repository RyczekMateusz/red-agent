import { Button } from './Button';
import { ArrowRightIcon } from './icons';

type NumberPadProps = {
  value: string;
  onChange: (value: string) => void;
};

const MAX_DIGITS = 3;

const getNextValue = (value: string, key: string) => {
  if (key === 'C') return '';
  if (key === 'backspace') return value.slice(0, -1);
  if (value.length >= MAX_DIGITS) return value;
  if (value === '' && key === '0') return value;
  return value + key;
};

export const NumberPad = ({ value, onChange }: NumberPadProps) => {
  const buttons = [
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    'C',
    '0',
    'backspace',
  ];
  return (
    <div className="flex-1 px-1 pt-1 grid grid-cols-3 grid-rows-4 gap-1">
      {buttons.map((text, index) => (
        <Button
          variant="secondary"
          size="key"
          key={index}
          onClick={() => onChange(getNextValue(value, text))}
        >
          {text === 'backspace' ? (
            <ArrowRightIcon className="rotate-180" />
          ) : (
            text
          )}
        </Button>
      ))}
    </div>
  );
};
