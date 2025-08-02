import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: 'About page',
};

export default function About() {
  return (
    <div className="flex flex-col gap-4 p-16 max-h-[900px] overflow-y-auto">
      <h1 className="text-2xl font-bold text-center">About</h1>
      <p className="text-sm text-gray-500 text-center">This is the about page</p>
    </div>
  );
}
