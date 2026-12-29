import clsx from 'clsx';

export type HpBarProps = {
  max: number;
  value: number;
  lost?: number;
  warning?: boolean;
  inverted?: boolean;
  size?: 'sm' | 'md';
};

export const HpBar = ({
  max,
  value,
  lost = 0,
  warning = false,
  inverted = false,
  size = 'md',
}: HpBarProps) => {
  const filledCount = Math.min(Math.max(value, 0), max);
  const lostCount = Math.min(Math.max(lost, 0), max - filledCount);

  const { segment, gap } = segmentSize[size];
  const step = segment + gap;
  const barWidth = max * step - gap;
  // Above 45 HP the segments shrink, so the bar never gets wider than at 45 HP.
  const maxBarWidth = MAX_FULL_SIZE_SEGMENTS * step - gap;

  // Percentages let the segments shrink together with the bar on narrow screens.
  const toPercent = (px: number) => `${(px / barWidth) * 100}%`;

  // Every layer draws the full bar and shows only its own range of segments.
  const getLayerStyle = (color: string, from: number, to: number) => ({
    backgroundImage: `repeating-linear-gradient(90deg, ${color} 0 ${toPercent(segment)}, transparent ${toPercent(segment)} ${toPercent(step)})`,
    clipPath: `inset(0 calc(100% - ${toPercent(to * step)}) 0 ${toPercent(from * step)})`,
  });

  return (
    <div
      role="meter"
      aria-label="HP"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={filledCount}
      className={clsx('max-w-full', hpBarSizeClass[size])}
    >
      <div
        className="relative h-full max-w-full"
        style={{ width: Math.min(barWidth, maxBarWidth) }}
      >
        <div
          className="absolute inset-0"
          style={getLayerStyle(getEmptyColor(size, inverted), 0, max)}
        />
        <div
          className="absolute inset-0"
          style={getLayerStyle(getFillColor(warning, inverted), 0, filledCount)}
        />
        <div
          className="absolute inset-0"
          style={getLayerStyle(
            'var(--color-accent)',
            filledCount,
            filledCount + lostCount,
          )}
        />
      </div>
    </div>
  );
};

const MAX_FULL_SIZE_SEGMENTS = 45;

// One segment is 1 HP. Values in px.
const segmentSize = {
  sm: { segment: 4, gap: 2 },
  md: { segment: 6, gap: 2 },
};

const hpBarSizeClass = {
  sm: 'shrink-0 h-4.5 w-67.5',
  md: 'h-5.5 w-full',
};

const getEmptyColor = (size: 'sm' | 'md', inverted: boolean) => {
  if (inverted) return 'var(--color-surface-paper-dim)';
  // The small bar sits on lighter rows, so it needs a lighter empty color.
  if (size === 'sm') return 'var(--color-meter-empty-on-key)';
  return 'var(--color-meter-empty)';
};

const getFillColor = (warning: boolean, inverted: boolean) => {
  // Yellow is unreadable on a light background, so inverted wins.
  if (inverted) return 'var(--color-on-paper)';
  if (warning) return 'var(--color-warning)';
  return 'var(--color-meter-fill)';
};
