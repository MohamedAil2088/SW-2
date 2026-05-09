'use client';

import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock, faTruckFast, faCheckCircle, faBox } from '@fortawesome/free-solid-svg-icons';
import Swal from 'sweetalert2';

const GATEWAY_URL = 'http://127.0.0.1:8080';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async (retries = 15, delay = 2000) => {
    try {
      if (retries === 15) setLoading(true);
      const res = await fetch(`${GATEWAY_URL}/api/orders/all`);
      if (res.ok) {
        setOrders(await res.json());
      } else if (res.status === 503) {
        throw new Error('Service Unavailable');
      } else {
        setOrders([]);
      }
    } catch (err) {
      if (retries > 0) {
        console.warn(`Failed to fetch orders. Retrying in ${delay/1000}s...`);
        setTimeout(() => fetchOrders(retries - 1, delay), delay);
      } else {
        console.error('Failed to fetch orders after multiple attempts', err);
      }
    } finally {
      if (retries === 0 || setOrders.length > 0) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (orderId: string, newStatus: string) => {
    try {
      const res = await fetch(`${GATEWAY_URL}/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'text/plain' },
        body: newStatus
      });
      if (res.ok) {
        setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
        Swal.fire({
          toast: true,
          position: 'top-end',
          icon: 'success',
          title: `Order status updated to ${newStatus}`,
          showConfirmButton: false,
          timer: 2000,
          background: '#111',
          color: '#fff',
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getStatusStyle = (status: string) => {
    if (status === 'PENDING') return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
    if (status === 'SHIPPED') return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
    if (status === 'DELIVERED') return 'bg-green-500/10 text-green-500 border-green-500/20';
    return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
  };

  const getStatusIcon = (status: string) => {
    if (status === 'PENDING') return faClock;
    if (status === 'SHIPPED') return faTruckFast;
    if (status === 'DELIVERED') return faCheckCircle;
    return faBox;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Orders Management</h1>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Live Sync
        </div>
      </div>
      
      <div className="glass rounded-xl overflow-hidden border border-gray-200">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 text-gray-700 font-medium uppercase tracking-wider text-xs border-b border-gray-200">
            <tr>
              <th className="p-5">Order ID</th>
              <th className="p-5">Customer</th>
              <th className="p-5">Total</th>
              <th className="p-5">Status</th>
              <th className="p-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr><td colSpan={5} className="p-8 text-center text-gray-500">Loading Elite Orders...</td></tr>
            ) : orders.length === 0 ? (
              <tr><td colSpan={5} className="p-8 text-center text-gray-500">No orders placed yet.</td></tr>
            ) : (
              orders.map(order => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors duration-200">
                  <td className="p-5 font-mono text-xs text-gray-500">#{order.id.slice(-8).toUpperCase()}</td>
                  <td className="p-5">
                    <p className="text-gray-900 font-medium">{order.userId}</p>
                    <p className="text-xs text-gray-500 mt-1">{order.shippingAddress || 'No Address'}</p>
                  </td>
                  <td className="p-5 font-bold text-[#d4af37]">${(order.totalAmount || 0).toLocaleString()}</td>
                  <td className="p-5">
                    <span className={`px-3 py-1.5 rounded-full text-xs font-semibold border flex items-center w-fit gap-2 ${getStatusStyle(order.status)}`}>
                      <FontAwesomeIcon icon={getStatusIcon(order.status)} /> {order.status}
                    </span>
                  </td>
                  <td className="p-5 text-right">
                    <select 
                      value={order.status}
                      onChange={(e) => updateStatus(order.id, e.target.value)}
                      className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-[#d4af37] focus:border-[#d4af37] block p-2.5 outline-none cursor-pointer hover:border-gray-300 transition-colors inline-block"
                    >
                      <option value="PENDING">Pending</option>
                      <option value="SHIPPED">Shipped</option>
                      <option value="DELIVERED">Delivered</option>
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
