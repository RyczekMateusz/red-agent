import type { Item } from './api-schema';

export const cyberwareSlotLabel: Record<NonNullable<Item['slot']>, string> = {
  NEURAL: 'Cybersynapsy',
  EYE: 'Oko',
  AUDIO: 'Słuch',
  ARM: 'Ręka',
  LEG: 'Noga',
  INTERNAL: 'Cyborgizacje wewnętrzne',
  EXTERNAL: 'Cyborgizacje zewnętrzne',
  FASHION: 'Cybermoda',
  BORG: 'Borgizacja',
};

const attacks = (count: number) => (count === 1 ? '1 atak' : `${count} ataki`);

// One line of numbers, for example: 3k6 · 2 ataki
export const getItemStats = (item: Item): string => {
  const parts = [
    item.slot && cyberwareSlotLabel[item.slot],
    item.damage,
    item.rateOfFire && attacks(item.rateOfFire),
    item.headArmor && `głowa ${item.headArmor}`,
    item.bodyArmor && `ciało ${item.bodyArmor}`,
  ].filter(Boolean);

  return parts.length > 0 ? parts.join(' · ') : (item.effect ?? '');
};
