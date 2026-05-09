'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChartPie, faBoxOpen, faClipboardList, faBell, faPowerOff, faGlobe, faLock } from '@fortawesome/free-solid-svg-icons';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const router = useRouter();

  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const savedUserStr = typeof window !== 'undefined' ? localStorage.getItem('user') : null;
  const savedUser = savedUserStr ? JSON.parse(savedUserStr) : null;
  const activeUser = user || savedUser;

  useEffect(() => {
    if (isClient && !activeUser) {
      router.push('/login');
    }
  }, [isClient, activeUser, router]);

  if (!isClient) return null; // Wait for hydration

  const isAdmin = activeUser && (activeUser.role === 'ROLE_ADMIN' || activeUser.role === 'ADMIN');

  if (!isAdmin && activeUser) {
    return (
      <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col items-center justify-center p-8">
        <FontAwesomeIcon icon={faLock} className="text-6xl text-red-600 mb-6" />
        <h1 className="text-4xl font-bold mb-4">Access Denied</h1>
        <p className="text-gray-600 mb-8 max-w-md text-center">
          You do not have the required permissions to view the Admin Workspace. This area is restricted to administrators only.
        </p>
        <Link href="/" className="px-6 py-3 bg-[#d4af37] text-white font-semibold rounded-xl hover:bg-[#eacc5e] transition-colors gap-2 flex items-center shadow-lg">
          <FontAwesomeIcon icon={faGlobe} /> Return to Store
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col md:flex-row font-sans">
      
      {/* Floating Sidebar */}
      <aside className="w-full md:w-72 bg-white border-r border-gray-200 flex flex-col justify-between hidden md:flex h-screen sticky top-0 shadow-xl">
        <div>
          {/* Brand */}
          <div className="p-8 border-b border-gray-200">
            <h2 className="text-3xl font-extrabold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-[#d4af37] to-[#8a7020]">
              Topia
            </h2>
            <p className="text-xs text-gray-500 uppercase tracking-[0.2em] mt-2">Admin Workspace</p>
          </div>

          {/* Navigation */}
          <nav className="p-6 space-y-2 mt-4">
            <Link href="/admin" className="group flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all duration-300">
              <span className="w-6 text-center opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-transform group-hover:text-[#d4af37] text-gray-400">
                <FontAwesomeIcon icon={faChartPie} size="lg" />
              </span>
              <span className="font-medium text-gray-600 group-hover:text-gray-900">Dashboard</span>
            </Link>
            
            <Link href="/admin/products" className="group flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all duration-300">
              <span className="w-6 text-center opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-transform group-hover:text-[#d4af37] text-gray-400">
                <FontAwesomeIcon icon={faBoxOpen} size="lg" />
              </span>
              <span className="font-medium text-gray-600 group-hover:text-gray-900">Products</span>
            </Link>
            
            <Link href="/admin/orders" className="group flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all duration-300">
              <span className="w-6 text-center opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-transform group-hover:text-[#d4af37] text-gray-400">
                <FontAwesomeIcon icon={faClipboardList} size="lg" />
              </span>
              <span className="font-medium text-gray-600 group-hover:text-gray-900">Orders</span>
            </Link>
          </nav>
        </div>

        {/* User Profile / Logout */}
        <div className="p-6 border-t border-gray-200">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-200 text-gray-900">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#d4af37] to-[#fff] flex items-center justify-center text-white font-bold shadow-sm">
              {activeUser?.firstName ? activeUser.firstName.charAt(0).toUpperCase() : 'A'}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold truncate text-gray-900">{activeUser?.firstName || 'Admin'} {activeUser?.lastName || ''}</p>
              <p className="text-xs text-gray-500 truncate">{activeUser?.email}</p>
            </div>
            <button onClick={logout} className="text-red-500 hover:text-red-600 transition-colors cursor-pointer p-2" title="Logout">
              <FontAwesomeIcon icon={faPowerOff} size="lg" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen">
        
        {/* Mobile Header (Shown only on small screens) */}
        <header className="md:hidden bg-white border-b border-gray-200 p-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-[#d4af37]">Topia Admin</h2>
          <div className="flex gap-4">
            <Link href="/admin" className="text-gray-400 hover:text-gray-900"><FontAwesomeIcon icon={faChartPie} /></Link>
            <Link href="/admin/products" className="text-gray-400 hover:text-gray-900"><FontAwesomeIcon icon={faBoxOpen} /></Link>
            <Link href="/admin/orders" className="text-gray-400 hover:text-gray-900"><FontAwesomeIcon icon={faClipboardList} /></Link>
          </div>
        </header>

        {/* Topbar (Desktop) */}
        <header className="hidden md:flex items-center justify-between px-10 py-6 bg-white/80 sticky top-0 z-10 backdrop-blur-md border-b border-gray-100">
          <div>
            <h1 className="text-2xl font-light text-gray-600">Welcome back, <span className="font-semibold text-gray-900">{user?.username || 'Admin'}</span></h1>
            <p className="text-sm text-gray-500 mt-1">Here is what is happening with your store today.</p>
          </div>
          <div className="flex gap-4">
            <button className="w-10 h-10 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors relative">
               <FontAwesomeIcon icon={faBell} className="text-gray-500" />
               <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <Link href="/" className="px-5 py-2 flex items-center gap-2 rounded-full bg-white border border-gray-200 text-sm font-medium hover:bg-[#d4af37] text-gray-700 hover:text-white transition-all group shadow-sm">
              <FontAwesomeIcon icon={faGlobe} className="group-hover:text-white" /> View Store
            </Link>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-1 p-6 md:p-10 animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
