import type { CharacterDetails } from './api-schema';

type PreviewDamageProps = {
  hp: number;
  maxHp: number;
  amount: number;
};

type WoundStatus = Pick<CharacterDetails, 'woundState' | 'actionPenalty'>;

export type HpPreview = WoundStatus & {
  hp: number;
  lost: number;
};

export const woundStateLabel: Record<CharacterDetails['woundState'], string> = {
  none: 'Bez obrażeń',
  light: 'Lekko ranny',
  serious: 'Poważnie ranny',
  mortal: 'Śmiertelnie ranny',
};

// The API returns only the action penalty. This one applies at 0 HP.
export const zeroHpMovePenalty = '-6 do Ruchu (minimum 1)';

// Same rules as in api/src/characters/hp.ts. Keep both files in sync.
const getWoundState = (hp: number, maxHp: number): WoundStatus => {
  if (hp === 0) return { woundState: 'mortal', actionPenalty: -4 };
  if (hp < maxHp / 2) return { woundState: 'serious', actionPenalty: -2 };
  if (hp < maxHp) return { woundState: 'light', actionPenalty: 0 };
  return { woundState: 'none', actionPenalty: 0 };
};

// Preview only. The server calculates the real result.
export const previewDamage = ({
  hp,
  maxHp,
  amount,
}: PreviewDamageProps): HpPreview => {
  const newHp = Math.max(hp - amount, 0);

  return {
    hp: newHp,
    lost: hp - newHp,
    ...getWoundState(newHp, maxHp),
  };
};

export const previewHeal = ({
  hp,
  maxHp,
  amount,
}: PreviewDamageProps): HpPreview => {
  const newHp = Math.min(hp + amount, maxHp);

  return {
    hp: newHp,
    lost: 0,
    ...getWoundState(newHp, maxHp),
  };
};
