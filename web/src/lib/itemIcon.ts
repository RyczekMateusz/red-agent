import {
  BulletsIcon,
  CybereyeIcon,
  FlashlightIcon,
  HeavyPistolIcon,
  JacketIcon,
  KnifeIcon,
  type IconComponent,
} from '../components/icons';
import type { Item } from './api-schema';

const itemKindIcon: Record<Item['kind'], IconComponent> = {
  WEAPON: HeavyPistolIcon,
  ARMOR: JacketIcon,
  CYBERWARE: CybereyeIcon,
  AMMO: BulletsIcon,
  GEAR: FlashlightIcon,
};

export const getItemIcon = (item: Item): IconComponent =>
  item.melee ? KnifeIcon : itemKindIcon[item.kind];
