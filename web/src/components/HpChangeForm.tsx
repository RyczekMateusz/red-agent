import clsx from 'clsx';
import { useState, type ReactNode } from 'react';
import { AppHeader } from './AppHeader';
import { Button } from './Button';
import { ArrowRightIcon } from './icons';
import { NumberPad } from './NumberPad';
import { Notice } from './Notice';
import { HpBar } from './HpBar';
import type { CharacterDetails } from '../lib/api-schema';
import { woundStateLabel, zeroHpMovePenalty, type HpPreview } from '../lib/hp';

type HpChangeFormProps = {
  character: CharacterDetails;
  title: string;
  inputLabel: string;
  submitLabel: (amount: number) => string;
  preview: (amount: number) => HpPreview;
  onSubmit: (amount: number) => void;
  onBack: () => void;
  pending: boolean;
  isError: boolean;
  hint?: ReactNode;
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
  isError,
  hint,
}: HpChangeFormProps) => {
  const [value, setValue] = useState('');

  const { hp, maxHp } = character;
  const amount = Number(value);
  const preview = getPreview(amount);
  const woundClassName = woundClassNames[preview.woundState];

  let penalty = 'brak kar';

  if (preview.actionPenalty !== 0) {
    penalty = `${preview.actionPenalty} do wszystkich akcji`;
  }
  if (preview.hp === 0) {
    penalty += `, ${zeroHpMovePenalty}`;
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
              <span className={clsx('font-display text-hp-md', woundClassName)}>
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
          {hint || (
            <>
              {preview.woundState !== 'none' && (
                <>
                  <span className={clsx('text-body-lg-strong', woundClassName)}>
                    {woundStateLabel[preview.woundState]}
                  </span>
                  {': '}
                </>
              )}
              {penalty}
            </>
          )}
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

      {isError && (
        <Notice className="mx-1 mt-1">
          Nie zapisano. HP się nie zmieniło, spróbuj jeszcze raz.
        </Notice>
      )}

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

const woundClassNames = {
  none: '',
  light: '',
  serious: 'text-warning',
  mortal: 'text-accent',
};
