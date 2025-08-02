import { rootPagesConfig, shopPagesConfig } from '../config/pages.config';

export interface MenuItemType {
    href: string;
    text: string;
}

export const shopMenuItems: MenuItemType[] = [
    { href: shopPagesConfig.SSR(), text: 'SSR' },
    { href: shopPagesConfig.SSG(), text: 'SSG' },
    { href: shopPagesConfig.ISR(), text: 'ISR' },
];

export const menuItems: MenuItemType[] = [
    { href: rootPagesConfig.home(), text: 'Home' },
    { href: rootPagesConfig.login(), text: 'Login' },
    { href: rootPagesConfig.tagClient(), text: 'Tag Client' },
    { href: rootPagesConfig.tagServer(), text: 'Tag Server' },
    { href: rootPagesConfig.profileClient('username'), text: 'Profile Client' },
    { href: shopMenuItems[0].href, text: 'Shop' },
    { href: rootPagesConfig.about(), text: 'About' },
];
