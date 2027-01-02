import type { Item, OwnedItem } from './api-schema';

// Chips have no install site. Fashionware can be put on right away.
export const isSelfInstalled = (item: Item) =>
  item.kind === 'CYBERWARE' &&
  (item.installSite === null || item.slot === 'FASHION');

export const waitsForInstall = ({ item, equipped }: OwnedItem) =>
  item.kind === 'CYBERWARE' && !equipped && !isSelfInstalled(item);

export const canPlayerEquip = (item: Item) =>
  item.kind === 'WEAPON' ||
  item.kind === 'ARMOR' ||
  (isSelfInstalled(item) && item.humanityLoss === '0');
