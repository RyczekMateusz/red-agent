import { SvgIcon, type IconProps } from './SvgIcon';

export const CharacterIcon = (props: IconProps) => (
  <SvgIcon viewBox="0 0 32 32" strokeWidth={2.5} {...props}>
    <path d="M16 3l11 4v9c0 6-5 10-11 13C10 26 5 22 5 16V7z" />
    <path d="M10 16h4l2-5 2 9 2-4h3" />
  </SvgIcon>
);

export const MessageIcon = (props: IconProps) => (
  <SvgIcon viewBox="0 0 32 32" strokeWidth={2.5} {...props}>
    <path d="M3 5h26v18H14l-7 6v-6H3z" />
  </SvgIcon>
);

export const BagIcon = (props: IconProps) => (
  <SvgIcon viewBox="0 0 32 32" strokeWidth={2.5} {...props}>
    <path d="M6 29V13a10 8 0 0 1 20 0v16z" />
    <path d="M12 6V3h8v3" />
    <path d="M11 29v-9h10v9" />
    <path d="M11 14h10" />
  </SvgIcon>
);

export const MarketIcon = (props: IconProps) => (
  <SvgIcon viewBox="0 0 32 32" strokeWidth={2.5} {...props}>
    <path d="M4 13h24v15H4z" />
    <path d="M2 13l4-9h20l4 9" />
    <path d="M12 28v-8h8v8" />
  </SvgIcon>
);

export const CameraIcon = (props: IconProps) => (
  <SvgIcon viewBox="0 0 32 32" strokeWidth={2.5} {...props}>
    <path d="M3 9h7l3-4h6l3 4h7v18H3z" />
    <circle cx="16" cy="17" r="5" />
  </SvgIcon>
);

export const BackIcon = (props: IconProps) => (
  <SvgIcon viewBox="0 0 24 24" strokeWidth={3} {...props}>
    <path d="M15 3l-9 9 9 9" />
  </SvgIcon>
);

export const ArrowRightIcon = (props: IconProps) => (
  <SvgIcon viewBox="0 0 34 34" strokeWidth={4} {...props}>
    <path d="M3 17h26M19 6l11 11-11 11" />
  </SvgIcon>
);

export const CloseIcon = (props: IconProps) => (
  <SvgIcon viewBox="0 0 22 22" strokeWidth={3} {...props}>
    <path d="M3 3l16 16M19 3L3 19" />
  </SvgIcon>
);

export const CheckIcon = (props: IconProps) => (
  <SvgIcon viewBox="0 0 18 18" strokeWidth={3} {...props}>
    <path d="M2 9l5 5 9-11" />
  </SvgIcon>
);

export const MenuIcon = (props: IconProps) => (
  <SvgIcon viewBox="0 -2 26 26" strokeWidth={3} {...props}>
    <path d="M1 3h24M1 11h24M1 19h24" />
  </SvgIcon>
);

export const WarningIcon = (props: IconProps) => (
  <SvgIcon viewBox="0 0 24 24" strokeWidth={2.5} {...props}>
    <path d="M12 3L22 21H2z" />
    <path d="M12 10v5M12 17v2" />
  </SvgIcon>
);
