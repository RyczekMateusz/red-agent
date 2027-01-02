import clsx from 'clsx';
import type { PropsWithChildren } from 'react';
import { getItemIcon } from '../lib/itemIcon';
import type { Item } from '../lib/api-schema';
import { Button } from './Button';
import { CloseIcon } from './icons';
import { getItemParams } from '../lib/itemParams';
import { Stat } from './Stat';

type ItemCardProps = {
  item: Item;
  onClose: () => void;
  className?: string;
};

export const ItemCard = ({
  item,
  onClose,
  className,
  children,
}: PropsWithChildren<ItemCardProps>) => {
  const Icon = getItemIcon(item);
  const params = getItemParams(item);
  return (
    <section
      className={clsx(
        'max-h-full overflow-y-auto bg-surface-paper text-on-paper',
        className,
      )}
    >
      <div className="py-3 grid place-items-center bg-surface-paper-dim">
        <Icon size={200} />
      </div>
      <div className="relative p-4 flex flex-col gap-4">
        <Button
          variant="ghost"
          size="icon-sm"
          className="absolute top-2 right-1"
          aria-label="Zamknij"
          onClick={onClose}
        >
          <CloseIcon size={20} />
        </Button>

        <h2 className="pr-10 font-display text-title-lg">{item.name}</h2>

        {params.length > 0 && (
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.3fr)] gap-3">
            {params.map((param) => (
              <Stat label={param.label} value={param.value} key={param.label} />
            ))}
          </div>
        )}

        {item.effect && (
          <div className="flex-1 flex flex-col min-w-0">
            <span className="font-sans text-body-strong">Co daje</span>
            <span className="font-sans text-body">{item.effect}</span>
          </div>
        )}

        {item.description && (
          <div className="flex-1 flex flex-col min-w-0">
            <span className="font-sans text-body-strong">Opis</span>
            <span className="font-sans text-body">{item.description}</span>
          </div>
        )}

        {children}
      </div>
    </section>
  );
};
