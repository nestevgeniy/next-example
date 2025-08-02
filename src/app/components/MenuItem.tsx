import Link from 'next/link';
import type { MenuItemType } from './menu.data';

interface Props {
  item: MenuItemType;
  isActive: boolean;
}

export default function MenuItem({ item, isActive }: Props) {
  return <Link className={`hover:text-blue-500 ${isActive ? 'font-bold' : ''}`} href={item.href}>{item.text}</Link>;
}