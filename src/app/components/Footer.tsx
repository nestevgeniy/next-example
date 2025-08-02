'use client';

import { useRouter } from 'next/navigation';
import { rootPagesConfig } from '../config/pages.config';

export default function Footer() {
  const router = useRouter();

  return (
    <footer className="flex justify-center items-center h-16 bg-gray-100">
      <button className="bg-blue-500 text-white px-4 py-2 rounded-md" onClick={() => router.push(rootPagesConfig.home())}>
        Go to Home
      </button>
    </footer>
  );
}