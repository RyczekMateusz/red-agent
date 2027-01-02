import type { Item, OwnedItem } from './api-schema';

type ItemGroup = {
  title: string;
  matches: (item: Item) => boolean;
};

const itemGroups: ItemGroup[] = [
  {
    title: 'Broń',
    matches: (item) => item.kind === 'WEAPON' || item.damage !== null,
  },
  {
    title: 'Pancerz',
    matches: (item) =>
      item.kind === 'ARMOR' ||
      item.headArmor !== null ||
      item.bodyArmor !== null,
  },
  { title: 'Wszczepy', matches: (item) => item.kind === 'CYBERWARE' },
  {
    title: 'Sprzęt i amunicja',
    matches: (item) => item.kind === 'AMMO' || item.kind === 'GEAR',
  },
];

export const groupItems = (ownedItems: OwnedItem[]) =>
  itemGroups
    .map(({ title, matches }) => ({
      title,
      ownedItems: ownedItems
        .filter(({ item }) => matches(item))
        .toSorted((a, b) => Number(b.equipped) - Number(a.equipped)),
    }))
    .filter((group) => group.ownedItems.length > 0);
