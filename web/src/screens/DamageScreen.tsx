import { useNavigate } from '@tanstack/react-router';
import { AppHeader } from '../components/AppHeader';
import { useSelectedCharacter } from '../hooks/useSelectedCharacter';
import { useQuery } from '@tanstack/react-query';
import { characterQuery } from '../queries/characters';
import { NumberPad } from '../components/NumberPad';
import { useState } from 'react';
import { HpBar } from '../components/HpBar';
import { ArrowRightIcon } from '../components/icons';
import { previewDamage } from '../lib/hp';
import clsx from 'clsx';
import { Button } from '../components/Button';
import { useDamage } from '../hooks/useHpChange';

export const DamageScreen = () => {
  const navigate = useNavigate();
  const { selectedCharacterId } = useSelectedCharacter();
  const { data: characterData } = useQuery({
    ...characterQuery.getById(selectedCharacterId!),
    enabled: false,
  });
  const [value, setValue] = useState('');
  const { mutate, isPending } = useDamage(selectedCharacterId!);

  const { hp, maxHp } = characterData!;
  const preview = previewDamage({ hp, maxHp, amount: Number(value) });
  const wound = woundInfo[preview.woundState];

  let penalty = 'brak kar';

  if (preview.actionPenalty !== 0) {
    penalty = `${preview.actionPenalty} do wszystkich akcji`;
  }
  if (preview.woundState === 'mortal') {
    penalty += ', co turę rzuć na śmierć';
  }

  let submitText = 'Odejmij HP';

  if (isPending) {
    submitText = 'Zapisuję';
  } else if (value !== '') {
    submitText = `Odejmij ${value} HP`;
  }

  return (
    <div className="h-dvh flex flex-col">
      <AppHeader
        title="Obrażenia"
        onBack={() => navigate({ to: '/character' })}
      />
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
        <span className="text-body-lg">Po odjęciu pancerza</span>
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
          loading={isPending}
          onClick={() =>
            mutate(Number(value), {
              onSuccess: async () => {
                setValue('');
                await navigate({ to: '/character', replace: true });
              },
            })
          }
        >
          {submitText}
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
