import clsx from 'clsx';
import type { OwnedItem } from '../lib/api-schema';
import { ItemThumb } from './ItemThumb';
import { waitsForInstall } from '../lib/cyberware';
import { getItemIcon } from '../lib/itemIcon';
import { getItemStats } from '../lib/itemStats';
import { Button } from './Button';
import { Link } from '@tanstack/react-router';

type BackpackItemProps = {
  ownedItem: OwnedItem;
  onShoot?: () => void;
  pending?: boolean;
};

type BackpackItemVariant = 'inUse' | 'stored' | 'plain';

export const BackpackItem = ({
  ownedItem,
  onShoot,
  pending = false,
}: BackpackItemProps) => {
  const { item, ammo, quantity } = ownedItem;

  return (
    <div className="shrink-0 flex gap-1">
      <Link
        to={`/backpack/$ownedItemId`}
        params={{ ownedItemId: ownedItem.id }}
        className={clsx(
          'flex-1 min-w-0 p-2 pr-4 flex items-center gap-3 border-t-2 border-edge-key border-l-4 transition duration-75 text-left',
          variantClass[getVariant(ownedItem)],
          'hover:bg-surface-key-hover active:bg-surface-key-press active:translate-y-0.5',
          'focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current',
        )}
      >
        <ItemThumb Icon={getItemIcon(item)} size="sm" />
        <div className="flex-1 min-w-0">
          <div className="wrap-break-word font-sans text-body-lg-strong">
            {item.name}
          </div>
          <div className="truncate text-secondary font-sans text-body">
            {getItemStats(item)}
            {waitsForInstall(ownedItem) && ' · czeka na montaż'}
          </div>
        </div>
        {item.magazineSize !== null ? (
          <span className="font-display text-title-md">
            {ammo}/{item.magazineSize}
          </span>
        ) : (
          quantity > 1 && (
            <span className="font-display text-title-md">×{quantity}</span>
          )
        )}
      </Link>

      {onShoot && ownedItem.equipped && item.magazineSize !== null && (
        <Button
          variant="secondary"
          size="key"
          className="w-16"
          onClick={onShoot}
          disabled={pending || ownedItem.ammo === 0}
        >
          -1
        </Button>
      )}
    </div>
  );
};

const getVariant = ({ item, equipped }: OwnedItem): BackpackItemVariant => {
  if (equipped) return 'inUse';
  return item.kind === 'AMMO' || item.kind === 'GEAR' ? 'plain' : 'stored';
};

const variantClass: Record<BackpackItemVariant, string> = {
  inUse: 'border-l-edge-active bg-surface-key text-primary',
  stored: 'border-l-transparent bg-surface-body text-secondary',
  plain: 'border-l-transparent bg-surface-key text-primary',
};
