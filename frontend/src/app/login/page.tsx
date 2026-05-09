'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

export default function LoginPage() {
  const { login } = useAuth();
  
  // Safe way to check search params without triggering Next.js Suspense boundary errors
  const justRegistered = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('registered') === 'true' : false;
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData?.message || 'Invalid credentials');
      }

      const data = await response.json();
      login(data.token || '', {
        username: data.firstName || 'User',
        role: data.role || 'CUSTOMER',
        email: data.email || email,
        firstName: data.firstName,
        lastName: data.lastName
      });

    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="glass p-8 w-full max-w-md rounded-3xl border border-slate-200">
        <h2 className="text-3xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
          Sign In
        </h2>

        {justRegistered && (
          <div className="text-green-700 text-sm mb-4 text-center bg-green-50 p-3 rounded-xl border border-green-200">
            ✅ Account created successfully! Please login with your credentials.
          </div>
        )}

        {error && <div className="text-red-500 text-sm mb-4 text-center bg-red-50 p-3 rounded-xl border border-red-100">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1 text-gray-700">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              className="w-full p-3 rounded-xl bg-white border border-gray-200 focus:border-blue-400 focus:outline-none transition-colors text-gray-900"
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1 text-gray-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full p-3 rounded-xl bg-white border border-gray-200 focus:border-blue-400 focus:outline-none transition-colors text-gray-900"
              required
            />
          </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 mt-4 text-white bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl font-medium shadow-md shadow-blue-500/20 hover:from-blue-600 hover:to-indigo-700 transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-500 text-sm">
          Don't have an account? <Link href="/register" className="text-blue-500 hover:text-blue-600 transition-colors">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}
