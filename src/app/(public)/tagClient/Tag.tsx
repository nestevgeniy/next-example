'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { rootPagesConfig } from '../../config/pages.config';

export default function Tag() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tag = searchParams.get('tag');

  const setSomeTag = () => {
    const params = new URLSearchParams(searchParams);
    params.set('tag', 'some-tag');
    router.push(`${rootPagesConfig.tagClient()}?${params.toString()}`);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold">{tag ?? 'There is no tag'}</h1>
      <button className="bg-blue-500 text-white px-4 py-2 rounded-md" onClick={() => setSomeTag()}>Set a tag</button>
    </div>
  );
}
