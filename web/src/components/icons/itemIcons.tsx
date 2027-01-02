import { SvgIcon, type IconProps } from './SvgIcon';

// Item silhouettes are twice as wide as they are tall, so `size={72}` is 72x36.
const ItemIcon = ({ size = 72, ...props }: IconProps) => (
  <SvgIcon
    viewBox="0 0 120 60"
    size={size}
    height={size / 2}
    fill="currentColor"
    stroke="none"
    fillRule="evenodd"
    {...props}
  />
);

export const PistolIcon = (props: IconProps) => (
  <ItemIcon {...props}>
    <path d="M14 12H98L104 18V28H62V34L56 40H46L41 54H23L30 28H14ZM48 30V35H54L57 32V30Z" />
  </ItemIcon>
);

export const HeavyPistolIcon = (props: IconProps) => (
  <ItemIcon {...props}>
    <path d="M8 10H104L110 16V30H64V36L58 42H48L43 57H22L30 30H8ZM50 32V37H56L59 34V32ZM16 15V24H19V15ZM23 15V24H26V15Z" />
  </ItemIcon>
);

export const SmgIcon = (props: IconProps) => (
  <ItemIcon {...props}>
    <path d="M10 18H30V14H84V18H108V24H84V30H70L66 40H58L62 30H50L46 56H34L36 30H30V34L14 40H10Z" />
  </ItemIcon>
);

export const RifleIcon = (props: IconProps) => (
  <ItemIcon {...props}>
    <path d="M4 22L26 18H46V13H66V18H92V21H118V24H92V29H66L72 46H61L55 29H48L43 42H34L37 29H28L6 38Z" />
  </ItemIcon>
);

export const JacketIcon = (props: IconProps) => (
  <ItemIcon {...props}>
    <path d="M46 5H52L60 18L68 5H74L93 12L105 50H92L84 30V57H62V22H58V57H36V30L28 50H15L27 12Z" />
  </ItemIcon>
);

export const HelmetIcon = (props: IconProps) => (
  <ItemIcon {...props}>
    <path d="M26 40C26 20 42 10 60 10C78 10 92 20 94 38L112 44V48H26Z" />
  </ItemIcon>
);

export const InjectorIcon = (props: IconProps) => (
  <ItemIcon {...props}>
    <path d="M10 26H22V18H28V26H34V20H84V26H96L116 29V31L96 34H84V40H34V34H28V42H22V34H10ZM42 26H74V34H42Z" />
  </ItemIcon>
);

export const CybereyeIcon = (props: IconProps) => (
  <ItemIcon {...props}>
    <path d="M60 8A22 22 0 1 0 60 52A22 22 0 1 0 60 8ZM60 17A13 13 0 1 1 60 43A13 13 0 1 1 60 17ZM60 24A6 6 0 1 0 60 36A6 6 0 1 0 60 24ZM84 28H108V32H84Z" />
  </ItemIcon>
);

export const CyberdeckIcon = (props: IconProps) => (
  <ItemIcon {...props}>
    <path d="M18 12H102V48H18ZM26 18V34H70V18ZM78 18V24H94V18ZM78 28V34H94V28ZM26 39V43H94V39Z" />
  </ItemIcon>
);

export const AgentIcon = (props: IconProps) => (
  <ItemIcon {...props}>
    <path d="M42 4H78V56H42ZM47 10V46H73V10ZM57 49V52H63V49Z" />
  </ItemIcon>
);

export const FlashlightIcon = (props: IconProps) => (
  <ItemIcon {...props}>
    <path d="M12 22H66L78 16H96V44H78L66 38H12ZM84 22V38H90V22Z" />
  </ItemIcon>
);

export const KnifeIcon = (props: IconProps) => (
  <ItemIcon {...props}>
    <path d="M6 30L62 18H70V40H30ZM74 14H80V46H74ZM84 22H114V38H84Z" />
  </ItemIcon>
);

export const BulletsIcon = (props: IconProps) => (
  <ItemIcon {...props}>
    <path d="M27 54V28C27 18 31 10 37 5C43 10 47 18 47 28V54ZM51 54V28C51 18 55 10 61 5C67 10 71 18 71 28V54ZM75 54V28C75 18 79 10 85 5C91 10 95 18 95 28V54Z" />
  </ItemIcon>
);
