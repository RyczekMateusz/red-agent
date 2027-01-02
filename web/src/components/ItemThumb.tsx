import clsx from 'clsx';
import { CameraIcon, type IconComponent } from './icons';

type ItemThumbProps = {
  size?: 'sm' | 'md' | 'lg';
  Icon?: IconComponent;
};

export const ItemThumb = ({ size = 'md', Icon }: ItemThumbProps) => {
  const iconSize = size === 'sm' ? 48 : 72;
  return (
    <div
      className={clsx(
        'shrink-0 grid place-items-center bg-surface-well text-primary w-18 h-18',
        size === 'sm' && 'w-14! h-14!',
        size === 'lg' && 'w-21! h-21!',
      )}
    >
      {Icon ? (
        <Icon size={iconSize} />
      ) : (
        <CameraIcon size={28} className="text-disabled" />
      )}
    </div>
  );
};
