import type { Metadata } from 'next';
import TagClient from './Tag';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Tag Client',
  description: 'Tag Client page',
};

export default async function TagClientPage() {
    return (
      <div className="flex flex-col gap-4 p-16 max-h-[900px] overflow-y-auto">
        <h1 className="text-2xl font-bold text-center">Tag Client</h1>
        <p className="text-sm text-gray-500 text-center">This is the tag client page</p>
        <Suspense fallback={<div>Loading...</div>}>
          <TagClient />
        </Suspense>
      </div>
    );
  }