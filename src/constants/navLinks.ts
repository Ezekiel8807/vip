import Crown from '@/public/images/crown.svg';
import Home from '@/public/images/home.svg';
import History from '@/public/images/history.svg';
import MagicWand from '@/public/images/magic-wand.svg';
import Settings from '@/public/images/settings.svg';
import { PATHS } from './paths';

interface NavLink {
  label: string;
  href: string;
  icon: typeof Home;
}

export const navLinks: NavLink[] = [
  {
    label: 'Home',
    href: PATHS.dashboard,
    icon: Home,
  },
  {
    label: 'Activities',
    href: PATHS.activities,
    icon: History,
  },
  {
    label: 'Bonuses',
    href: PATHS.bonuses.index,
    icon: MagicWand,
  },
  {
    label: 'Vip',
    href: PATHS.vip,
    icon: Crown,
  },
  {
    label: 'Settings',
    href: PATHS.SETTINGS,
    icon: Settings,
  },
];
