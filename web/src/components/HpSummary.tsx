import clsx from 'clsx';
import type { CharacterDetails } from '../lib/api-schema';
import { HpBar } from './HpBar';

type HpSummaryProps = {
  character: CharacterDetails;
  size?: 'md' | 'lg';
};

export const HpSummary = ({ character, size = 'md' }: HpSummaryProps) => {
  const { hp, maxHp, woundState, actionPenalty } = character;

  let penalty = 'Brak kar';
  let woundDesc = '';

  if (actionPenalty !== 0) {
    penalty = `${actionPenalty} to all actions`;
  }

  switch (woundState) {
    case 'light':
      woundDesc = 'Lekkie rany';
      break;
    case 'mortal':
      woundDesc = 'Umierasz - rzuć na śmierć co turę';
      break;
    case 'serious':
      woundDesc = 'Ciężkie rany';
      break;
    default:
      woundDesc = '';
      break;
  }

  return (
    <div className={clsx('flex flex-col bg-surface-well gap-4')}>
      <div className="flex items-end gap-3">
        <span
          className={clsx(
            'font-display',
            size === 'md' ? 'text-hp-md' : 'text-hp-lg',
            hp === 0 && 'text-accent',
          )}
        >
          {hp}
        </span>
        <div className="flex flex-col">
          <span className="text-secondary text-body-lg">HP z {maxHp}</span>
          {!!woundDesc && (
            <span className="text-body-lg-strong">{woundDesc}</span>
          )}
          {!!woundDesc && <span className="text-body-lg">{penalty}</span>}
        </div>
      </div>

      <HpBar max={maxHp} value={hp} />
    </div>
  );
};
