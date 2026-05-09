'use client';

import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart, setIsCartOpen } = useCart();
  const pathname = usePathname();

  const cartCount = cart?.items?.reduce((total, item) => total + (item.quantity || 1), 0) || 0;

  return (
    <nav className="glass-nav fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* LOGO */}
        <Link href="/" className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 hover:scale-105 transition-transform">
          Topia
        </Link>
        
        {/* LINKS */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className={`transition-colors hover:text-blue-500 ${pathname === '/' ? 'text-blue-500' : 'text-gray-600'}`}>
            Home
          </Link>
          <Link href="/products" className={`transition-colors hover:text-blue-500 ${pathname === '/products' ? 'text-blue-500' : 'text-gray-600'}`}>
            Products
          </Link>
        </div>

        {/* AUTH / ACTIONS */}
        <div className="flex items-center gap-4">
          {/* CART ICON */}
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-gray-800 hover:text-blue-500 transition-colors mx-2"
          >
            <span className="text-xl">🛒</span>
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">
                {cartCount}
              </span>
            )}
          </button>

          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-gray-600 text-sm hidden md:block">
                Hello, <span className="font-bold text-gray-900">{user.username}</span>
              </span>
              {(user.role === 'ROLE_ADMIN' || user.role === 'ADMIN' || (user.email && user.email.includes('admin'))) && (
                <Link href="/admin" className="px-4 py-2 rounded-full bg-gradient-to-r from-[#d4af37] to-[#eacc5e] text-black text-sm font-bold shadow-[0_0_15px_rgba(212,175,55,0.4)] hover:shadow-[0_0_25px_rgba(212,175,55,0.6)] hover:scale-105 transition-all duration-300 flex items-center gap-2">
                  <span className="text-xs">⚡</span> Dashboard
                </Link>
              )}
              <button 
                onClick={logout}
                className="px-5 py-2 rounded-full border border-black/10 hover:bg-red-50 hover:text-red-600 hover:border-red-500/50 text-gray-800 text-sm transition-all duration-300"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link 
              href="/login"
              className="px-6 py-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium hover:from-blue-500 hover:to-purple-500 shadow-lg shadow-purple-500/25 transition-all duration-300 transform hover:scale-105"
            >
              Sign In
            </Link>
          )}

        </div>

      </div>
    </nav>
  );
}
