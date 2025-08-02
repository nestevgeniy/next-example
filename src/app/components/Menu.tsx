'use client';

import { usePathname, useSelectedLayoutSegment } from 'next/navigation';
import MenuItem from './MenuItem';
import { type MenuItemType } from './menu.data';
import { match } from 'path-to-regexp';

export default function Menu({ menuItems }: { menuItems: MenuItemType[] }) {
  const pathname = usePathname();
  const segment = useSelectedLayoutSegment();

  const isActive = (path: string) => !!match(path)(pathname);

  console.log('pathname', pathname);
  console.log('segment', segment);

  return (
    <nav className="flex gap-4 mr-6">
        {menuItems.map((item) => (
            <MenuItem key={item.href} item={item} isActive={isActive(item.href)} />
        ))}
    </nav>
  );
}
