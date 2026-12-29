import clsx from 'clsx';
import type { IconComponent } from './icons';
import { Link, type LinkProps } from '@tanstack/react-router';

type TileProps = {
  title: string;
  Icon: IconComponent;
  subtitle?: string;
  layout?: 'row' | 'column';
  variant?: 'key' | 'light';
  badge?: number;
  disabled?: boolean;
  to: LinkProps['to'];
  className?: string;
};

export const Tile = ({
  title,
  Icon,
  subtitle,
  layout = 'row',
  variant = 'key',
  badge,
  disabled = false,
  to,
  className,
}: TileProps) => {
  return (
    <Link
      to={to}
      disabled={disabled}
      className={clsx(
        className,
        layout === 'row'
          ? 'px-4 flex items-center gap-4'
          : 'p-4 flex flex-col justify-between',
        disabled
          ? 'border-t-2 border-edge-key bg-surface-body text-secondary'
          : [
              'transition duration-75 active:translate-y-0.5 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current',
              variant === 'key'
                ? 'border-t-2 border-edge-key bg-surface-key active:bg-surface-key-press hover:bg-surface-key-hover'
                : 'bg-surface-paper text-on-paper active:bg-surface-paper-dim hover:bg-surface-paper-hover',
            ],
      )}
    >
      <div className="flex justify-between">
        <Icon className="w-10 h-10" />
        {badge && <div>{badge}</div>}
      </div>
      <div className="flex flex-col">
        <span className="font-display text-title-md">{title}</span>
        {subtitle && (
          <span className="text-secondary font-sans text-body-lg">
            {subtitle}
          </span>
        )}
      </div>
    </Link>
  );
};
