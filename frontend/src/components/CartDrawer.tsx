'use client';

import React from 'react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart } = useCart();
  const { user } = useAuth();

  if (!isCartOpen) return null;

  const handleClose = () => setIsCartOpen(false);

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
        onClick={handleClose}
      />
      
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 flex flex-col border-l border-gray-200 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gray-50/80">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            🛒 Shopping Cart
          </h2>
          <button 
            onClick={handleClose}
            className="text-gray-500 hover:text-gray-900 p-2 rounded-full hover:bg-gray-200 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
          {!user ? (
            <div className="text-center text-gray-600 my-auto text-lg">
              Please log in to view your cart.
            </div>
          ) : !cart || cart.items.length === 0 ? (
            <div className="text-center text-gray-500 my-auto">
              <div className="text-6xl mb-4 opacity-50">🛒</div>
              <p className="text-xl">Your cart is empty</p>
            </div>
          ) : (
            cart.items.map((item) => (
              <div key={item.productId} className="flex gap-4 p-4 glass rounded-2xl items-center relative group border border-gray-100 shadow-sm">
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0 relative">
                  {item.imageUrl ? (
                     <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                  ) : (
                     <div className="w-full h-full flex items-center justify-center text-3xl opacity-50">📸</div>
                  )}
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-900 font-semibold line-clamp-1 mb-1">{item.title}</h4>
                  <p className="text-purple-600 font-bold">${item.price?.toFixed(2)}</p>
                  <p className="text-gray-600 text-sm mt-1">Quantity: {item.quantity}</p>
                </div>
                <button 
                  onClick={() => removeFromCart(item.productId)}
                  className="bg-red-100 text-red-600 hover:bg-red-500 hover:text-white w-8 h-8 rounded-full flex items-center justify-center absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-md"
                  title="Remove"
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {user && cart && cart.items.length > 0 && (
          <div className="p-6 border-t border-gray-200 bg-gray-50">
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-700 text-lg font-medium">Total:</span>
              <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
                ${cart.totalPrice?.toFixed(2)}
              </span>
            </div>
            
            <Link 
              href="/checkout"
              onClick={handleClose}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-4 rounded-xl text-center block transition-all shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40"
            >
              Checkout
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
