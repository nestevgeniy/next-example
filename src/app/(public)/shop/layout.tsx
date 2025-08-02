'use client';

import dynamic from 'next/dynamic';
import { shopMenuItems } from '../../components/menu.data';

const DynamicMenu = dynamic(() => import('../../components/Menu'), {
    ssr: false, loading: () => <div className="flex justify-center items-center text-2xl font-bold">Menu Loading...</div>
});

export default function ShopLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <h1 className="text-2xl font-bold text-center">Shop</h1>
            <div className="flex justify-center mt-4">
                <DynamicMenu menuItems={shopMenuItems} />
            </div>
            <div className="flex justify-center my-4">
                {children}
            </div>
        </div>
    );
}
