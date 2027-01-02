import type { Item } from '../generated/prisma/client.js';

export const isSelfInstalled = (item: Item) =>
  item.kind === 'CYBERWARE' &&
  (item.installSite === null || item.slot === 'FASHION');

export const canPlayerEquip = (item: Item) =>
  item.kind === 'WEAPON' ||
  item.kind === 'ARMOR' ||
  (isSelfInstalled(item) && item.humanityLoss === '0');
