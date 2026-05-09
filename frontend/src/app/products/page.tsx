'use client';

import React from 'react';
import ProductList from '@/components/ProductList';

export default function ProductsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-12 text-center">
        <h1 className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-4 tracking-tight">
          Browse Our Products
        </h1>
        <p className="text-slate-500 text-lg max-w-2xl mx-auto">
          Discover the best products at the best prices. We offer a wide selection to suit all tastes with high professionalism.
        </p>
      </div>
      
      {/* ProductList already handles fetching and displaying the grid */}
      <ProductList />
    </div>
  );
}
