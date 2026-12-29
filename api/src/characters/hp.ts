export type WoundState = 'none' | 'light' | 'serious' | 'mortal';

type GetWoundStateProps = {
  hp: number;
  maxHp: number;
};

type ApplyDamageProps = {
  hp: number;
  amount: number;
};

type ApplyHealProps = {
  hp: number;
  maxHp: number;
  amount: number;
};

type WoundStatus = {
  woundState: WoundState;
  actionPenalty: number;
};

export const getWoundState = ({
  hp,
  maxHp,
}: GetWoundStateProps): WoundStatus => {
  if (hp === 0) {
    return { woundState: 'mortal', actionPenalty: -4 };
  }
  if (hp < maxHp / 2) {
    return { woundState: 'serious', actionPenalty: -2 };
  }
  if (hp < maxHp) {
    return { woundState: 'light', actionPenalty: 0 };
  }
  return { woundState: 'none', actionPenalty: 0 };
};

export const applyDamage = ({ hp, amount }: ApplyDamageProps) => {
  return Math.max(hp - amount, 0);
};

export const applyHeal = ({ hp, maxHp, amount }: ApplyHealProps) => {
  return Math.min(hp + amount, maxHp);
};
