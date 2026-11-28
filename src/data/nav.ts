// Main site navigation — the single list used by every banner and the 404 page.
import type { MenuItem } from '../components/MenuList.astro';

const MAIN_NAV = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Reviews', href: '/game-reviews/' },
];

/** Main nav items, with `current` set for the page at `pathname`. */
export function mainNav(pathname: string): MenuItem[] {
  const path = pathname.replace(/\/$/, '') || '/';
  return MAIN_NAV.map((item) => {
    const href = item.href.replace(/\/$/, '') || '/';
    const current = href === '/' ? path === '/' : path.startsWith(href);
    return { ...item, current };
  });
}
