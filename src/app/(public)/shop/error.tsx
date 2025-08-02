'use client';

export default function Error({ error }: { error: Error }) {
    return <div className='flex justify-center items-center text-2xl font-bold h-20'>Error: {error.message}</div>;
}
