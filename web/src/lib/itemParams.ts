import type { Item } from './api-schema';
import { cyberwareSlotLabel } from './itemStats';

type ItemParam = { label: string; value: string | number };

const qualityLabel: Record<NonNullable<Item['quality']>, string> = {
  POOR: 'Niska',
  STANDARD: 'Zwykła',
  EXCELLENT: 'Doskonała',
};

const installSiteLabel: Record<NonNullable<Item['installSite']>, string> = {
  MALL: 'Galeria',
  CLINIC: 'Klinika',
  HOSPITAL: 'Szpital',
};

export const getItemParams = (item: Item): ItemParam[] => {
  const params: { label: string; value: string | number | null }[] = [
    { label: 'Miejsce', value: item.slot && cyberwareSlotLabel[item.slot] },
    { label: 'Strata', value: item.humanityLoss },
    {
      label: 'Montaż',
      value: item.installSite && installSiteLabel[item.installSite],
    },
    { label: 'Obrażenia', value: item.damage },
    { label: 'Ataki', value: item.rateOfFire },
    { label: 'Ręce', value: item.hands },
    { label: 'Jakość', value: item.quality && qualityLabel[item.quality] },
    {
      label: 'Ukryjesz',
      value:
        item.concealable === null ? null : item.concealable ? 'Tak' : 'Nie',
    },
    { label: 'Umiejętność', value: item.skill },
    { label: 'Głowa', value: item.headArmor },
    { label: 'Ciało', value: item.bodyArmor },
    {
      label: 'Kara',
      value: item.armorPenalty === 0 ? 'Brak' : item.armorPenalty,
    },
  ];

  return params.filter((param): param is ItemParam => param.value !== null);
};
