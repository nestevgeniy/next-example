import type { Metadata } from 'next';
import type { TagSearchParams } from './tag.type';
import TagServer from './Tag';

export const metadata: Metadata = {
  title: 'Server Tag',
  description: 'Server tag page',
};

export default async function TagServerPage({ searchParams }: TagSearchParams) {
    return (
      <div className="flex flex-col gap-4 p-16 max-h-[900px] overflow-y-auto">
        <h1 className="text-2xl font-bold text-center">Server Tag</h1>
        <p className="text-sm text-gray-500 text-center">This is the server tag page</p>
        <TagServer searchParams={searchParams} />
      </div>
    );
  }