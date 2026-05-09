'use client';

import React, { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

const GATEWAY_URL = 'http://127.0.0.1:8080';

export default function CheckoutPage() {
  const { cart, clearCart, loading } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  
  const [address, setAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Redirect if empty cart or not logged in
  useEffect(() => {
    if (!loading && (!cart || cart.items.length === 0) && !success) {
      router.push('/products');
    }
    if (!user) {
      router.push('/login');
    }
  }, [cart, user, loading, router, success]);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !address.trim() || !cart || cart.items.length === 0) return;

    setIsSubmitting(true);
    setError('');

    try {
      const encodedAddress = encodeURIComponent(address);
      const res = await fetch(`${GATEWAY_URL}/api/orders/checkout/${user.username}?shippingAddress=${encodedAddress}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (!res.ok) throw new Error('Failed to create order');
      
      setSuccess(true);
      await clearCart();
    } catch (err) {
      setError('تعذر الاتصال بالخادم.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading || !cart || (!user && !success)) {
    return <div className="py-24 text-center text-slate-500">Loading...</div>;
  }

  if (success) {
    return (
      <div className="container mx-auto px-4 py-24 min-h-[60vh] flex items-center justify-center">
        <div className="glass rounded-3xl p-12 max-w-lg text-center border border-green-500/30 w-full animate-fade-in-up">
          <div className="text-7xl mb-6">🎉</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Your request has been set!</h1>
          <p className="text-gray-600 mb-8">
            Thank you for shopping with us. Your order is processing and will be sent shortly to:
            <br />
            <span className="font-semibold text-gray-900 bg-gray-100 px-4 py-2 rounded-xl inline-block mt-4">{address}</span>
          </p>
          <button
            onClick={() => router.push('/products')}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-purple-500/25 block w-full"
          >
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-gray-900 mb-12 text-center">Checkout</h1>
      
      <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">
        {/* Checkout Form */}
        <div className="lg:w-2/3">
          <div className="glass rounded-3xl p-8 border border-gray-100">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Shipping Address</h2>
            
            {error && (
              <div className="bg-red-500/20 text-red-300 p-4 rounded-xl mb-6 border border-red-500/30">
                {error}
              </div>
            )}
            
            <form onSubmit={handleCheckout} className="space-y-6">
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">Full Name</label>
                <input 
                  type="text" 
                  value={user?.username || ''}
                  disabled
                  className="w-full bg-gray-100 border border-gray-200 rounded-xl px-4 py-3 text-gray-500 cursor-not-allowed outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">Detailed Shipping Address</label>
                <textarea 
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. Riyadh, Al Yasmeen, King Abdulaziz Road, Building 15"
                  className="w-full glass border border-gray-200 focus:border-purple-500 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 outline-none transition-all h-32 resize-none"
                />
              </div>

              {/* Fake payment info info card */}
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex items-start gap-4 mt-8">
                <span className="text-2xl mt-1">🚚</span>
                <div>
                  <h4 className="text-blue-600 font-semibold">Cash On Delivery Only</h4>
                  <p className="text-gray-500 text-sm mt-1">Based on location, the active payment method currently is COD.</p>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting || !address.trim() || cart.items.length === 0}
                className="w-full mt-8 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white font-bold py-4 rounded-xl text-lg transition-all shadow-lg shadow-green-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Confirming...' : 'Confirm Order 🚀'}
              </button>
            </form>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3">
          <div className="glass rounded-3xl p-8 border border-gray-100 sticky top-28">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 border-b border-gray-100 pb-4">Order Summary</h2>
            
            <div className="space-y-4 max-h-64 overflow-y-auto pr-2 mb-6 scrollbar-thin">
              {cart.items.map((item) => (
                <div key={item.productId} className="flex gap-4 items-center">
                  <div className="w-16 h-16 rounded-xl bg-gray-100 flex-shrink-0 flex items-center justify-center overflow-hidden">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                    ) : (<span>📦</span>)}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-gray-900 text-sm font-medium line-clamp-1">{item.title}</h4>
                    <p className="text-gray-500 text-xs mt-1">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-blue-600 font-bold text-sm text-right">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${cart.totalPrice?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping Fees</span>
                <span className="text-green-600 text-sm tracking-wide">FREE</span>
              </div>
              <div className="border-t border-gray-100 pt-4 flex justify-between text-gray-900 font-bold text-xl">
                <span>Total Amount</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">
                  ${cart.totalPrice?.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
