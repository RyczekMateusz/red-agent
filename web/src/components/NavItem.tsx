import { Link, type LinkProps } from '@tanstack/react-router';
import clsx from 'clsx';
import type { IconComponent } from './icons';

type NavItemProps = {
  label: string;
  to: LinkProps['to'];
  Icon: IconComponent;
  active?: boolean;
  dot?: boolean;
};

export const NavItem = ({
  label,
  to,
  Icon,
  active = false,
  dot = false,
}: NavItemProps) => {
  return (
    <Link
      to={to}
      className={clsx(
        'relative flex-1 h-17 border-t-2 flex flex-col items-center justify-center gap-0.5 font-sans text-label transition duration-75',
        'active:translate-y-0.5 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current',
        active
          ? 'border-edge-active bg-surface-well text-primary active:bg-surface-key-press hover:bg-surface-key'
          : 'border-edge-key bg-surface-key text-secondary active:bg-surface-key-press hover:bg-surface-key-hover',
      )}
    >
      <Icon />
      {dot && (
        <div className="absolute top-2 right-5.5 w-3 h-3 bg-accent z-50" />
      )}
      <span>{label}</span>
    </Link>
  );
};
