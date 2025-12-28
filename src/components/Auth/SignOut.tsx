"use client";

import { useRouter } from 'next/navigation';

export default function SignOutButton() {
  const router = useRouter();

  const handleSignOut = async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' });
    router.push('/auth/sign-in');
  };

  return (
    <button onClick={handleSignOut} className="rounded bg-red-500 px-3 py-1 text-white">Sign Out</button>
  );
}
