'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

const GATEWAY_URL = 'http://127.0.0.1:8080';

interface OrderItem {
  productId: string;
  title: string;
  imageUrl?: string;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  totalPrice: number;
  shippingAddress: string;
  status: 'PENDING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  createdAt: string;
}

export default function OrdersHistoryPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    let isMounted = true;
    
    const fetchOrders = async (retries = 15, delay = 2000) => {
      try {
        if (retries === 15) setLoading(true);
        const res = await fetch(`${GATEWAY_URL}/api/orders/user/${user.username}`);
        if (res.ok) {
          const data = await res.json();
          if (isMounted) {
            setOrders(data);
            setLoading(false);
          }
        } else if (res.status === 503) {
          throw new Error('Service Unavailable');
        } else {
          if (isMounted) {
            setLoading(false);
          }
        }
      } catch (err) {
        if (retries > 0 && isMounted) {
          console.warn(`Failed to load orders. Retrying in ${delay/1000}s...`);
          setTimeout(() => fetchOrders(retries - 1, delay), delay);
        } else if (isMounted) {
          console.error('Failed to load orders after multiple attempts', err);
          setLoading(false);
        }
      }
    };

    fetchOrders();
    
    return () => { isMounted = false; };
  }, [user, router]);

  if (loading) {
    return <div className="py-24 text-center text-gray-900 text-xl">Loading orders...</div>;
  }

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'SHIPPED':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'DELIVERED':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'CANCELLED':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'PENDING': return 'Pending ⏳';
      case 'SHIPPED': return 'Shipped 🚚';
      case 'DELIVERED': return 'Delivered ✅';
      case 'CANCELLED': return 'Cancelled ❌';
      default: return status;
    }
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-4xl font-bold text-gray-900">Order History</h1>
          <button 
            onClick={() => router.push('/products')}
            className="text-blue-600 hover:text-blue-700 font-medium bg-blue-50 px-6 py-2 rounded-xl transition shadow-sm"
          >
            ← Back to Products
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="glass rounded-3xl p-16 text-center border border-gray-100 shadow-sm">
            <div className="text-6xl mb-6 opacity-30">🛒</div>
            <h2 className="text-2xl text-gray-900 font-semibold mb-4">No previous orders</h2>
            <p className="text-gray-600 text-lg">It seems you haven't made any orders yet. Discover our premium products and start shopping!</p>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map((order) => (
              <div key={order.id} className="glass rounded-3xl p-6 md:p-8 border border-gray-100 hover:border-blue-200 transition-all shadow-md relative overflow-hidden group">
                
                {/* Header of Order Card */}
                <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-100 pb-6 mb-6 gap-4">
                  <div>
                    <h3 className="text-gray-500 text-sm mb-1">Order ID</h3>
                    <p className="text-gray-900 font-mono font-medium">{order.id.slice(0, 8).toUpperCase()}...{order.id.slice(-4).toUpperCase()}</p>
                  </div>
                  <div>
                    <h3 className="text-gray-500 text-sm mb-1">Order Date</h3>
                    <p className="text-gray-900 font-medium">{order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : 'Unknown'}</p>
                  </div>
                  <div>
                    <h3 className="text-gray-500 text-sm mb-1">Total</h3>
                    <p className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 font-black text-xl">
                      ${order.totalPrice?.toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <div className={`px-4 py-2 rounded-xl border text-sm font-bold flex items-center gap-2 ${getStatusStyle(order.status)}`}>
                      {getStatusText(order.status)}
                    </div>
                  </div>
                </div>

                {/* Shipping Details */}
                <div className="bg-gray-50 rounded-2xl p-4 mb-6 border border-gray-100">
                  <span className="text-gray-600 text-sm font-medium mr-2">📍 Shipping Address:</span>
                  <span className="text-gray-900">{order.shippingAddress}</span>
                </div>

                {/* Items List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {order.items.map((item, idx) => (
                    <div key={`${item.productId}-${idx}`} className="flex gap-4 items-center bg-white rounded-2xl p-3 border border-gray-100 hover:border-gray-300 transition shadow-sm">
                      <div className="w-16 h-16 rounded-xl bg-gray-100 flex-shrink-0 flex items-center justify-center overflow-hidden">
                        {item.imageUrl ? (
                          <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                        ) : (
                          <span className="opacity-50">🛍️</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-gray-900 text-sm font-medium line-clamp-1" title={item.title}>{item.title}</h4>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-gray-600 text-xs bg-gray-100 px-2 py-1 rounded-md">Qty: {item.quantity}</span>
                          <span className="text-blue-600 font-bold text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
