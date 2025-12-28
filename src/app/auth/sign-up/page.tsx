"use client";

import React, { useState } from 'react';
import InputGroup from '@/components/FormElements/InputGroup';
import { useRouter } from 'next/navigation';

export default function SignUpPage() {
  const router = useRouter();
  const [data, setData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'same-origin'
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || 'Sign up failed');

      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('auth:changed'));
      }

      router.push('/');
    } catch (err: any) {
      setError(err.message || 'Sign up failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="w-full max-w-md rounded-[10px] bg-white shadow-1 dark:bg-gray-dark p-6 sm:p-8">
        <h2 className="mb-4 text-2xl font-semibold">Create an account</h2>

        {error && (
          <div className="mb-4 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <InputGroup className="mb-0" label="Name" name="name" type="text" placeholder="Full name" handleChange={handleChange} />
          <InputGroup className="mb-0" label="Email" name="email" type="email" placeholder="Email address" handleChange={handleChange} />
          <InputGroup className="mb-0" label="Password" name="password" type="password" placeholder="Password" handleChange={handleChange} />

          <div className="mt-6">
            <button type="submit" className="w-full rounded-lg bg-primary py-3.5 text-white font-medium">{loading ? 'Signing up...' : 'Sign up'}</button>
          </div>

          <p className="text-center text-sm text-gray-6">By signing up, you agree to our <a href="#" className="text-primary">Terms</a> and <a href="#" className="text-primary">Privacy Policy</a>.</p>
        </form>
      </div>
    </div>
  );
}