import clsx from 'clsx';
import type { CharacterSummary } from '../lib/api-schema';

type CharacterItemProps = {
  character: CharacterSummary;
  active?: boolean;
  onClick?: (...args: any[]) => void;
};

export const CharacterItem = (props: CharacterItemProps) => {
  const { character, active, onClick } = props;

  return (
    <button
      onClick={onClick}
      className={clsx(
        'enabled:active:translate-y-0.5',
        'min-h-18 px-4 py-3 flex items-center justify-between gap-3 border-t-2 text-left transition duration-75',
        'focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current',
        active
          ? 'border-edge-active bg-surface-well enabled:active:bg-surface-key-press enabled:hover:bg-surface-key'
          : 'border-edge-key bg-surface-key enabled:active:bg-surface-key-press enabled:hover:bg-surface-key-hover',
      )}
    >
      <div>
        <span className="font-display text-title-md line-clamp-1">
          {character.name}
        </span>
        <span className="text-secondary font-sans text-body">
          {character.role}
        </span>
      </div>

      {active && <span className="font-sans text-body-strong">Active</span>}
    </button>
  );
};
