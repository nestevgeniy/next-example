import Header from "@/app/components/Header";
import type { PropsWithChildren } from "react";
import dynamic from 'next/dynamic';

const DynamicFooter = dynamic(() => import('@/app/components/Footer'), { // Lazy load Footer component
    loading: () => <div className="flex justify-center items-center text-2xl font-bold text-blue-500">Footer Loading...</div>
});

export default function Layout({ children }: PropsWithChildren) {
  return <div>
        <Header />
        {children}
        <DynamicFooter />
    </div>;
}