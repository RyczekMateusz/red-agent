import { getWoundState, applyDamage, applyHeal } from './hp.js';

describe('getWoundState', () => {
  test.for([
    { hp: 45, maxHp: 45, woundState: 'none', actionPenalty: 0 },
    { hp: 23, maxHp: 45, woundState: 'light', actionPenalty: 0 },
    { hp: 22, maxHp: 45, woundState: 'serious', actionPenalty: -2 },
    { hp: 1, maxHp: 45, woundState: 'serious', actionPenalty: -2 },
    { hp: 0, maxHp: 45, woundState: 'mortal', actionPenalty: -4 },
    { hp: 20, maxHp: 40, woundState: 'light', actionPenalty: 0 },
    { hp: 19, maxHp: 40, woundState: 'serious', actionPenalty: -2 },
  ])('$hp of $maxHp is $woundState', ({ hp, maxHp, ...expected }) => {
    expect(getWoundState({ hp, maxHp })).toEqual(expected);
  });
});

describe('applyDamage', () => {
  test.for([
    {
      hp: 45,
      maxHp: 45,
      amount: 1,
      expectedHp: 44,
      woundState: 'light',
      actionPenalty: 0,
    },
    {
      hp: 45,
      maxHp: 45,
      amount: 30,
      expectedHp: 15,
      woundState: 'serious',
      actionPenalty: -2,
    },
    {
      hp: 45,
      maxHp: 45,
      amount: 45,
      expectedHp: 0,
      woundState: 'mortal',
      actionPenalty: -4,
    },
    {
      hp: 45,
      maxHp: 45,
      amount: 50,
      expectedHp: 0,
      woundState: 'mortal',
      actionPenalty: -4,
    },
  ])(
    '$hp HP - $amount damage = $expectedHp',
    ({ hp, maxHp, amount, expectedHp, ...expected }) => {
      const newHp = applyDamage({ hp, amount });
      expect(newHp).toEqual(expectedHp);
      expect(getWoundState({ hp: newHp, maxHp })).toEqual(expected);
    },
  );
});

describe('applyHeal', () => {
  test.for([
    {
      hp: 44,
      maxHp: 45,
      amount: 1,
      expectedHp: 45,
      woundState: 'none',
      actionPenalty: 0,
    },
    {
      hp: 10,
      maxHp: 45,
      amount: 30,
      expectedHp: 40,
      woundState: 'light',
      actionPenalty: 0,
    },
    {
      hp: 0,
      maxHp: 45,
      amount: 45,
      expectedHp: 45,
      woundState: 'none',
      actionPenalty: 0,
    },
    {
      hp: 0,
      maxHp: 45,
      amount: 50,
      expectedHp: 45,
      woundState: 'none',
      actionPenalty: 0,
    },
  ])(
    '$hp HP + $amount heal = $expectedHp',
    ({ hp, maxHp, amount, expectedHp, ...expected }) => {
      const newHp = applyHeal({ hp, maxHp, amount });
      expect(newHp).toEqual(expectedHp);
      expect(getWoundState({ hp: newHp, maxHp })).toEqual(expected);
    },
  );
});
