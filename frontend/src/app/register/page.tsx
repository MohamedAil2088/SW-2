'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, lastName, email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || 'Registration failed.');
      }

      // Registration successful → redirect to login page
      router.push('/login?registered=true');

    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="glass p-8 w-full max-w-md rounded-3xl border border-slate-200">
        <h2 className="text-3xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
          Sign Up
        </h2>
        
        {error && <div className="text-red-500 text-sm mb-4 text-center bg-red-50 p-3 rounded-xl border border-red-100">{error}</div>}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1 text-gray-700">First Name</label>
              <input 
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="John"
                className="w-full p-3 rounded-xl bg-white border border-gray-200 focus:border-blue-400 focus:outline-none transition-colors text-gray-900"
                required
              />
            </div>
            <div>
              <label className="block text-sm mb-1 text-gray-700">Last Name</label>
              <input 
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Doe"
                className="w-full p-3 rounded-xl bg-white border border-gray-200 focus:border-blue-400 focus:outline-none transition-colors text-gray-900"
                required
              />
            </div>
          </div>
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
              placeholder="At least 6 characters"
              className="w-full p-3 rounded-xl bg-white border border-gray-200 focus:border-blue-400 focus:outline-none transition-colors text-gray-900"
              required
              minLength={6}
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 mt-4 text-white bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl font-medium shadow-md shadow-blue-500/20 hover:from-blue-600 hover:to-indigo-700 transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-500 text-sm">
          Already have an account? <Link href="/login" className="text-blue-500 hover:text-blue-600 transition-colors">Sign In</Link>
        </p>
      </div>
    </div>
  );
}
