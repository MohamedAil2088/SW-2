'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWallet, faBox, faTags, faSpinner } from '@fortawesome/free-solid-svg-icons';

const GATEWAY_URL = 'http://127.0.0.1:8080';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    revenue: 0,
    orders: 0,
    products: 0,
    pendingOrders: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    
    const fetchStats = async (retries = 15, delay = 2000) => {
      try {
        if (retries === 15) setLoading(true);
        
        // Fetch real data from the API
        const [ordersRes, productsRes] = await Promise.all([
          fetch(`${GATEWAY_URL}/api/orders/all`),
          fetch(`${GATEWAY_URL}/api/products`)
        ]);

        if (!ordersRes.ok || !productsRes.ok) throw new Error('Failed to fetch data');

        const orders = await ordersRes.json();
        const products = await productsRes.json();

        const totalOrders = orders.length;
        const totalProducts = products.length;
        const pendingOrders = orders.filter((o: any) => o.status === 'PENDING').length;
        const totalRevenue = orders.reduce((sum: number, o: any) => sum + (o.totalAmount || 0), 0);

        if (isMounted) {
          setStats({
            revenue: totalRevenue,
            orders: totalOrders,
            products: totalProducts,
            pendingOrders: pendingOrders
          });
          setLoading(false);
        }
      } catch (err) {
        if (retries > 0 && isMounted) {
          console.warn(`Failed to fetch dashboard stats. Retrying in ${delay/1000}s...`);
          setTimeout(() => fetchStats(retries - 1, delay), delay);
        } else if (isMounted) {
          console.error('Failed to fetch dashboard stats after multiple attempts', err);
          setLoading(false);
        }
      }
    };

    fetchStats();
    
    return () => { isMounted = false; };
  }, []);

  // Format currency
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(value);
  };

  const revenueString = formatCurrency(stats.revenue);
  const revenueMain = revenueString.split('.')[0];
  const revenueCents = revenueString.split('.')[1] || '00';

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 text-[#d4af37]">
        <FontAwesomeIcon icon={faSpinner} spin size="3x" />
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-fade-in">
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Card 1: Revenue */}
        <div className="relative overflow-hidden bg-white p-8 rounded-3xl border border-gray-200 group hover:border-[#d4af37]/50 transition-all duration-500 shadow-sm">
          <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-[#d4af37]/20 rounded-full blur-3xl group-hover:bg-[#d4af37]/30 transition-all"></div>
          <div>
            <p className="text-gray-500 font-medium tracking-wide text-sm uppercase mb-2">Total Revenue</p>
            <h3 className="text-4xl font-light text-gray-900">{revenueMain}<span className="text-[#d4af37] text-2xl font-bold">.{revenueCents}</span></h3>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <span className="text-xs text-green-700 bg-green-100 px-2 py-1 rounded-full">Live Data</span>
            <div className="text-3xl text-gray-300 group-hover:text-[#d4af37] transition-all"><FontAwesomeIcon icon={faWallet} /></div>
          </div>
        </div>
        
        {/* Card 2: Orders */}
        <div className="relative overflow-hidden bg-white p-8 rounded-3xl border border-gray-200 group hover:border-blue-500/50 transition-all duration-500 shadow-sm">
          <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-blue-100 rounded-full blur-3xl group-hover:bg-blue-200 transition-all"></div>
          <div>
            <p className="text-gray-500 font-medium tracking-wide text-sm uppercase mb-2">Total Orders</p>
            <h3 className="text-4xl font-light text-gray-900">{stats.orders}</h3>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <span className="text-xs text-blue-700 bg-blue-100 px-2 py-1 rounded-full">{stats.pendingOrders} awaiting fulfillment</span>
            <div className="text-3xl text-gray-300 group-hover:text-blue-500 transition-all"><FontAwesomeIcon icon={faBox} /></div>
          </div>
        </div>

        {/* Card 3: Products */}
        <div className="relative overflow-hidden bg-white p-8 rounded-3xl border border-gray-200 group hover:border-purple-500/50 transition-all duration-500 shadow-sm">
          <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-purple-100 rounded-full blur-3xl group-hover:bg-purple-200 transition-all"></div>
          <div>
            <p className="text-gray-500 font-medium tracking-wide text-sm uppercase mb-2">Active Products</p>
            <h3 className="text-4xl font-light text-gray-900">{stats.products}</h3>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <span className="text-xs text-purple-700 bg-purple-100 px-2 py-1 rounded-full">Live Sync</span>
            <div className="text-3xl text-gray-300 group-hover:text-purple-500 transition-all"><FontAwesomeIcon icon={faTags} /></div>
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="mt-12 bg-white p-10 rounded-3xl border border-gray-200 relative overflow-hidden shadow-sm">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#d4af37]/10 to-transparent opacity-50"></div>
        <div className="relative z-10">
          <h2 className="text-2xl font-light text-gray-900 mb-2">Command Center</h2>
          <p className="text-gray-600 max-w-2xl leading-relaxed">
            Welcome to the Topia exclusive admin portal. Manage your exclusive catalog, monitor elite client orders, and view high-level analytics directly from this interface.
          </p>
          <div className="mt-8 flex gap-4">
            <Link href="/admin/orders" className="px-6 py-3 bg-[#d4af37] text-white font-semibold rounded-xl hover:bg-[#c4a030] transition-colors shadow-md text-center block">
              Manage Orders
            </Link>
            <Link href="/admin/products" className="px-6 py-3 bg-white border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors shadow-sm text-center block">
              Manage Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
