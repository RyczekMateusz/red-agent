import type { ComponentType, SVGProps } from 'react';

export type IconProps = SVGProps<SVGSVGElement> & {
  /** Icon width in px. Defaults to 24, or 72 for item silhouettes. */
  size?: number;
};

/** Use it to type props that accept an icon, e.g. `icon={BagIcon}`. */
export type IconComponent = ComponentType<IconProps>;

// Shared base for all icons. The color comes from the parent's text color.
export const SvgIcon = ({ size = 24, ...props }: IconProps) => {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      {...props}
    />
  );
};
