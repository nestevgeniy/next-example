import type { TagSearchParams } from './tag.type';

export default async function Tag({ searchParams }: TagSearchParams) {
  const { tag } = await searchParams;

  return (
    <div>
      <h1 className="text-2xl font-bold">{tag ?? 'There is no tag'}</h1>
    </div>
  );
}
