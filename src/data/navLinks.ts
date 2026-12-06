export interface NavLinkItem {
  id: number;
  path: string;
  label: string;
}

export const navLinks: NavLinkItem[] = [
  { id: 1, path: '/project', label: 'Projects' },
  { id: 2, path: '/landowner', label: 'Landowner' },
  { id: 3, path: '/services', label: 'Services' },
  { id: 4, path: '/insights', label: 'Insights' },
  { id: 5, path: '/about', label: 'About' },
  { id: 6, path: '/career', label: 'Career' },
  { id: 7, path: '/contact', label: 'Contact' },
];
