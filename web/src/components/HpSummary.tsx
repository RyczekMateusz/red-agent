import clsx from 'clsx';
import type { CharacterDetails } from '../lib/api-schema';
import { woundStateLabel, zeroHpMovePenalty } from '../lib/hp';
import { HpBar } from './HpBar';
import { ZeroHpHelp } from './ZeroHpHelp';

type HpSummaryProps = {
  character: CharacterDetails;
  size?: 'md' | 'lg';
};

export const HpSummary = ({ character, size = 'md' }: HpSummaryProps) => {
  const { hp, maxHp, woundState, actionPenalty } = character;

  let penalty = 'Brak kar';

  if (actionPenalty !== 0) {
    penalty = `${actionPenalty} do wszystkich akcji`;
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
          {woundState !== 'none' && (
            <>
              <span className="text-body-lg-strong">
                {woundStateLabel[woundState]}
              </span>
              <span className="text-body-lg">{penalty}</span>
              {hp === 0 && (
                <span className="text-body-lg">{zeroHpMovePenalty}</span>
              )}
            </>
          )}
        </div>
      </div>

      <HpBar max={maxHp} value={hp} />

      {hp === 0 && <ZeroHpHelp />}
    </div>
  );
};
