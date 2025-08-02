import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Login',
  description: 'Login page',
};

export default function Login() {
    return (
      <div className="flex flex-col gap-4 p-16 max-h-[900px] overflow-y-auto">
        <h1 className="text-2xl font-bold text-center">Login</h1>
        <p className="text-sm text-gray-500 text-center">This is the login page</p>
      </div>
    );
  }