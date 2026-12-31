import clsx from 'clsx';
import { useState } from 'react';
import { AppHeader } from './AppHeader';
import { Button } from './Button';
import { ArrowRightIcon } from './icons';
import { NumberPad } from './NumberPad';
import { HpBar } from './HpBar';
import type { CharacterDetails } from '../lib/api-schema';
import type { HpPreview } from '../lib/hp';

type HpChangeFormProps = {
  character: CharacterDetails;
  title: string;
  inputLabel: string;
  submitLabel: (amount: number) => string;
  preview: (amount: number) => HpPreview;
  onSubmit: (amount: number) => void;
  onBack: () => void;
  pending: boolean;
};

export const HpChangeForm = ({
  character,
  title,
  inputLabel,
  submitLabel,
  preview: getPreview,
  onSubmit,
  onBack,
  pending,
}: HpChangeFormProps) => {
  const [value, setValue] = useState('');

  const { hp, maxHp } = character;
  const amount = Number(value);
  const preview = getPreview(amount);
  const wound = woundInfo[preview.woundState];

  let penalty = 'brak kar';

  if (preview.actionPenalty !== 0) {
    penalty = `${preview.actionPenalty} do wszystkich akcji`;
  }
  if (preview.woundState === 'mortal') {
    penalty += ', co turę rzuć na śmierć';
  }

  return (
    <div className="h-dvh flex flex-col">
      <AppHeader title={title} onBack={onBack} />
      <div className="p-4 flex flex-col gap-4 bg-surface-well">
        <div className="flex items-end gap-3">
          <span
            className={clsx(
              'font-display text-hp-md',
              value !== '' && 'text-secondary',
            )}
          >
            {hp}
          </span>
          {value !== '' && (
            <>
              <ArrowRightIcon size={34} className="mb-6 text-secondary" />
              <span
                className={clsx('font-display text-hp-md', wound.className)}
              >
                {preview.hp}
              </span>
            </>
          )}
        </div>
        <HpBar
          max={maxHp}
          value={preview.hp}
          lost={preview.lost}
          warning={preview.actionPenalty !== 0}
        />
        <p className="min-h-[2lh] text-body-lg">
          {wound.label && (
            <>
              <span className={clsx('text-body-lg-strong', wound.className)}>
                {wound.label}
              </span>
              {': '}
            </>
          )}
          {penalty}
        </p>
      </div>

      <div className="px-4 pt-4 pb-3 flex items-baseline justify-between">
        <span className="text-body-lg">{inputLabel}</span>
        <span
          className={clsx(
            'font-display text-number-xl',
            value === '' && 'text-disabled',
          )}
        >
          {value || '0'}
        </span>
      </div>

      <NumberPad value={value} onChange={setValue} />

      <div className="px-1 pt-3 pb-4">
        <Button
          size="lg"
          className="w-full"
          disabled={!value}
          loading={pending}
          onClick={() => onSubmit(amount)}
        >
          {pending ? 'Zapisuję' : submitLabel(amount)}
        </Button>
      </div>
    </div>
  );
};

const woundInfo = {
  none: { label: '', className: '' },
  light: { label: 'Lekkie rany', className: '' },
  serious: { label: 'Ciężkie rany', className: 'text-warning' },
  mortal: { label: 'Umierasz', className: 'text-accent' },
};
