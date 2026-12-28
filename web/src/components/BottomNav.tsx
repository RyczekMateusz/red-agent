import { useLocation } from '@tanstack/react-router';
import { BagIcon, CharacterIcon, MarketIcon, MessageIcon } from './icons';
import { NavItem } from './NavItem';

export const BottomNav = () => {
  const path = useLocation().pathname;

  const navItems = [
    { label: 'Character', icon: CharacterIcon, to: '/character' },
    { label: 'Backpack', icon: BagIcon, to: '/backpack' },
    { label: 'Messages', icon: MessageIcon, to: '/messages' },
    { label: 'Market', icon: MarketIcon, to: '/market' },
  ] as const;

  return (
    <nav className="flex gap-1 bg-surface-well">
      {navItems.map(({ label, icon, to }, index) => (
        <NavItem
          key={index}
          label={label}
          Icon={icon}
          to={to}
          active={path.startsWith(to)}
          dot={true}
        />
      ))}
    </nav>
  );
};
