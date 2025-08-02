import Link from 'next/link';
import { rootPagesConfig } from './config/pages.config';

export default function NotFound() {
  return (
    <div className="flex flex-col gap-4 p-16 max-h-[900px] overflow-y-auto">
      <h1 className="text-2xl font-bold text-center">404</h1>
      <p className="text-sm text-gray-500 text-center">The page you are looking for does not exist.</p>
      <Link href={rootPagesConfig.home()} className="text-sm text-gray-500 text-center underline">Go to home</Link>
    </div>
  );
}