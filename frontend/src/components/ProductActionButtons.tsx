'use client';

import React from 'react';
import { useCart } from '@/context/CartContext';

interface ProductActionButtonsProps {
  product: {
    id: string;
    title: string;
    price: number;
    imageUrl?: string;
    stock: number;
  };
  isOutOfStock: boolean;
}

export default function ProductActionButtons({ product, isOutOfStock }: ProductActionButtonsProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      title: product.title,
      price: product.price,
      imageUrl: product.imageUrl,
      quantity: 1
    });
  };

  return (
    <button 
      onClick={handleAddToCart}
      disabled={isOutOfStock}
      className={`w-full py-5 rounded-2xl text-xl font-bold transition-all duration-300 shadow-xl flex items-center justify-center gap-3 ${
        isOutOfStock 
        ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200' 
        : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-1'
      }`}
    >
      <span>🛒</span> Add to Cart
    </button>
  );
}
