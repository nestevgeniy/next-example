import type { Metadata } from 'next';
import ClientParams from './ClientParams';

export const metadata: Metadata = {
  title: 'Profile',
  description: 'Profile page',
};

export default async function ProfilePage() {
  return (
    <div className="flex flex-col gap-4 p-16 max-h-[900px] overflow-y-auto">
      <ClientParams />
    </div>
  );
}
